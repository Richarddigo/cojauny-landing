import { render, waitFor } from '@testing-library/react';
import { useReportWebVitals } from 'next/web-vitals';
import { track } from '@vercel/analytics';
import { trackBetaSignup, trackHeroVariant, trackSignupStep } from '@/lib/analytics';
import { buildConsent } from '@/lib/consent';
import { saveConsent } from '@/lib/consent-store';
import WebVitals from './WebVitals';

jest.mock('next/web-vitals', () => ({ useReportWebVitals: jest.fn() }));
jest.mock('@vercel/analytics', () => ({ track: jest.fn() }));

const originalMedia = window.matchMedia;
const originalLang = document.documentElement.lang;
const originalGtag = window.gtag;
const report = () => jest.mocked(useReportWebVitals).mock.calls.at(-1)![0];
function vital() {
  report()({ name: 'CLS', value: 0.123, id: 'cls-only' } as Parameters<ReturnType<typeof report>>[0]);
}

beforeEach(() => {
  localStorage.clear();
  window.gtag = jest.fn();
  document.documentElement.lang = 'es';
  window.matchMedia = jest.fn().mockReturnValue({ matches: true });
});

afterEach(() => {
  saveConsent(buildConsent(false));
  localStorage.clear();
  window.gtag = originalGtag;
  window.matchMedia = originalMedia;
  document.documentElement.lang = originalLang;
});

it.each([
  ['es', true, 'mobile'],
  ['fr', false, 'desktop'],
  ['en', true, 'mobile'],
  ['de', false, 'desktop'],
] as const)('uses the same consented dimensions for %s throughout the form', async (locale, narrow, device) => {
  document.documentElement.lang = locale;
  window.matchMedia = jest.fn().mockReturnValue({ matches: narrow });
  saveConsent(buildConsent(true));
  render(<WebVitals locale={locale} />);
  vital();
  trackHeroVariant('trust');
  trackSignupStep('start', 'full_form');
  trackSignupStep('error', 'full_form');
  trackBetaSignup('full_form');
  expect(jest.mocked(window.gtag!).mock.calls.map(call => call[1])).toEqual([
    'web_vital', 'hero_variant_impression', 'beta_signup_start', 'beta_signup_error', 'beta_signup',
  ]);
  expect(window.gtag).toHaveBeenCalledWith('event', 'web_vital', expect.objectContaining({ value: 123 }));
  for (const [, , data] of jest.mocked(window.gtag!).mock.calls) {
    expect(data).toMatchObject({ locale, device });
  }
  expect(window.matchMedia).toHaveBeenCalledWith('(max-width: 767px)');
  await waitFor(() => expect(track).toHaveBeenCalledTimes(2));
  expect(track).toHaveBeenCalledWith('beta_signup', {
    source: 'full_form', locale, device, hero_variant: 'trust',
  });
  expect(track).toHaveBeenCalledWith('hero_variant_impression', { variant: 'trust', locale, device });
});

it('does not register another observer on a rerender of the same locale', () => {
  const view = render(<WebVitals locale="es" />);
  const initial = report();
  view.rerender(<WebVitals locale="es" />);
  expect(report()).toBe(initial);
});

it('publishes in the current locale without registering a second callback', () => {
  saveConsent(buildConsent(true));
  const view = render(<WebVitals locale="es" />);
  const initial = report();
  view.rerender(<WebVitals locale="de" />);
  expect(report()).toBe(initial);
  vital();
  expect(window.gtag).toHaveBeenCalledWith('event', 'web_vital', expect.objectContaining({ locale: 'de' }));
});

it('ignores a retained callback after unmounting and mounting the locale layout again', () => {
  saveConsent(buildConsent(true));
  const view = render(<WebVitals locale="es" />);
  const old = report();
  view.unmount();
  render(<WebVitals locale="de" />);
  old({ name: 'LCP', value: 300, id: 'old' } as Parameters<typeof old>[0]);
  vital();
  expect(window.gtag).toHaveBeenCalledTimes(1);
  expect(window.gtag).toHaveBeenCalledWith('event', 'web_vital', expect.objectContaining({ locale: 'de' }));
});

it('keeps the original dimensions if the page changes while the analytics module loads', async () => {
  saveConsent(buildConsent(true));
  trackBetaSignup('hero');
  document.documentElement.lang = 'de';
  window.matchMedia = jest.fn().mockReturnValue({ matches: false });
  await waitFor(() => expect(track).toHaveBeenCalledWith('beta_signup',
    expect.objectContaining({ locale: 'es', device: 'mobile', source: 'hero' })));
});

it('never sends an arbitrary document language or a raw screen size', async () => {
  saveConsent(buildConsent(true));
  document.documentElement.lang = 'unexpected-private-value';
  window.matchMedia = undefined as unknown as typeof window.matchMedia;
  trackBetaSignup('hero');
  await waitFor(() => expect(track).toHaveBeenCalledTimes(1));
  expect(track).toHaveBeenCalledWith('beta_signup', {
    locale: 'unknown', device: 'unknown', hero_variant: 'trust', source: 'hero',
  });
  expect(window.gtag).toHaveBeenCalledWith('event', 'beta_signup', {
    locale: 'unknown', device: 'unknown', hero_variant: 'trust', event_label: 'hero', event_category: 'conversion',
  });
});

it('does not read the viewport or publish without consent or after withdrawal', async () => {
  render(<WebVitals locale="es" />);
  for (const choice of [undefined, false]) {
    if (choice !== undefined) saveConsent(buildConsent(choice));
    trackBetaSignup('hero');
    trackHeroVariant('savings');
    trackSignupStep('start', 'hero');
    vital();
  }
  expect(window.matchMedia).not.toHaveBeenCalled();
  expect(window.gtag).not.toHaveBeenCalled();
  saveConsent(buildConsent(true));
  trackBetaSignup('hero');
  trackHeroVariant('savings');
  saveConsent(buildConsent(false));
  await import('@vercel/analytics');
  await Promise.resolve();
  expect(track).not.toHaveBeenCalled();
});
