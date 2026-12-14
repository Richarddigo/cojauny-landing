import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { cookies } from 'next/headers';
import RecoveryPage from '../src/app/referral-recovery/[language]/page';
import { createReferralSession, REFERRAL_COOKIE } from '@/lib/referral-session';
import { locales, type Locale } from '@/locales/config';
import { getLandingCopy } from '@/locales/copy';
import { referralRecoveryCopy } from '@/locales/referral-recovery';

jest.mock('next/headers', () => ({ cookies: jest.fn() }));

const fetchMock = jest.fn() as jest.MockedFunction<typeof fetch>;
const originalFetch = global.fetch;
const originalSecret = process.env.REFERRAL_SESSION_SECRET;
const shareLink = 'https://cojauny.example/?ref=OWNER';
const ownerId = '00000000-0000-4000-8000-000000000001';

function reply(status: number, body: unknown = {}) {
  return { ok: status >= 200 && status < 300, status, json: async () => body } as Response;
}

function stats() {
  return reply(200, { data: [{ referral_link: shareLink, visits: 9, signups: 3 }] });
}

async function openPage(locale: Locale = 'es', token?: string) {
  const cookieJar = { get: (name: string) => name === REFERRAL_COOKIE && token ? { value: token } : undefined };
  jest.mocked(cookies).mockResolvedValue(cookieJar as Awaited<ReturnType<typeof cookies>>);
  return RecoveryPage({ params: Promise.resolve({ language: locale }) });
}

beforeEach(() => {
  process.env.REFERRAL_SESSION_SECRET = 'synthetic-referral-testing-secret-value';
  fetchMock.mockReset();
  global.fetch = fetchMock;
});

afterEach(() => {
  global.fetch = originalFetch;
  if (originalSecret === undefined) delete process.env.REFERRAL_SESSION_SECRET;
  else process.env.REFERRAL_SESSION_SECRET = originalSecret;
});

it.each([undefined, 'not-a-valid-session'])('shows the request form without reading stats for an anonymous visitor', async token => {
  render(await openPage('es', token));
  expect(screen.getByLabelText(referralRecoveryCopy.es.email)).toBeInTheDocument();
  expect(fetchMock).not.toHaveBeenCalled();
});

it.each(locales)('reopens the signed session in %s without asking for another code', async locale => {
  fetchMock.mockResolvedValueOnce(stats());
  render(await openPage(locale, createReferralSession(ownerId)));
  expect(await screen.findByDisplayValue(shareLink)).toHaveAccessibleName(getLandingCopy(locale).referralPanel.yourLink);
  expect(screen.queryByLabelText(referralRecoveryCopy[locale].code)).not.toBeInTheDocument();
  expect(fetchMock.mock.calls).toEqual([['/api/referral/stats', { cache: 'no-store' }]]);
});

it.each(['503', 'offline'])('retries only the stats read after redeeming the code and encountering %s', async fault => {
  const user = userEvent.setup();
  fetchMock.mockResolvedValueOnce(reply(200));
  if (fault === '503') fetchMock.mockResolvedValueOnce(reply(503));
  else fetchMock.mockRejectedValueOnce(new TypeError('Network unavailable'));
  fetchMock.mockResolvedValueOnce(stats());
  render(await openPage());
  const copy = referralRecoveryCopy.es;
  fireEvent.change(screen.getByLabelText(copy.email), { target: { value: 'owner@example.test' } });
  fireEvent.change(screen.getByLabelText(copy.code), { target: { value: '1234 5678 90AB CDEF' } });
  fireEvent.click(screen.getByRole('button', { name: copy.redeem }));
  expect(await screen.findByRole('alert')).toBeInTheDocument();
  const retry = screen.getByRole('button', { name: 'Volver a cargar las estadísticas' });
  retry.focus();
  await user.keyboard('{Enter}');
  expect(await screen.findByDisplayValue(shareLink)).toBeInTheDocument();
  expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
    '/api/referral/recovery', '/api/referral/stats', '/api/referral/stats',
  ]);
});

it('returns to recovery when the stats endpoint reports an expired session', async () => {
  fetchMock.mockResolvedValueOnce(reply(401));
  render(await openPage('es', createReferralSession(ownerId)));
  expect(await screen.findByRole('alert')).toBeInTheDocument();
  expect(screen.getByLabelText(referralRecoveryCopy.es.email)).toBeInTheDocument();
  expect(screen.queryByDisplayValue(shareLink)).not.toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it.each([
  ['en', 'private window'], ['es', 'ventana privada'], ['de', 'privaten Fenster'], ['fr', 'fenêtre de navigation privée'],
] as const)('guides a missing owner into a fresh browser session in %s', async (locale, instruction) => {
  fetchMock.mockResolvedValueOnce(reply(404));
  const previousWindow = render(await openPage(locale, createReferralSession(ownerId)));
  expect(await screen.findByRole('alert')).toHaveTextContent(instruction);
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  expect(fetchMock.mock.calls).toEqual([['/api/referral/stats', { cache: 'no-store' }]]);
  previousWindow.unmount();

  render(await openPage(locale));
  const copy = referralRecoveryCopy[locale];
  fireEvent.change(screen.getByLabelText(copy.email), { target: { value: 'owner@example.test' } });
  fetchMock.mockResolvedValueOnce(reply(202));
  const requestButton = screen.getByRole<HTMLButtonElement>('button', { name: copy.request });
  // This version of JSDOM does not populate SubmitEvent.submitter after a click.
  const submit = Object.assign(new Event('submit', { bubbles: true, cancelable: true }), { submitter: requestButton });
  fireEvent(requestButton.form!, submit);
  expect(await screen.findByRole('status')).toHaveTextContent(copy.requested);
  expect(JSON.parse(String(fetchMock.mock.lastCall?.[1]?.body))).toMatchObject({ action: 'request', locale });
});
