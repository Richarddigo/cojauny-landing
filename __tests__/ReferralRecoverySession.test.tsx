import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { cookies } from 'next/headers';
import RecoveryPage from '../src/app/referral-recovery/[language]/page';
import { generateMetadata } from '../src/app/referral-recovery/[language]/layout';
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

it.each(locales)('uses public image URLs on the private %s recovery page', async language => {
  const metadata = await generateMetadata({ params: Promise.resolve({ language }) });
  const prefix = language === 'en' ? '' : `/${language}`;
  expect(new URL(String(metadata.metadataBase)).origin).toBe('https://cojauny.com');
  expect(metadata.openGraph?.images).toEqual([`https://cojauny.com${prefix}/opengraph-image`]);
  expect(metadata.twitter?.images).toEqual([`https://cojauny.com${prefix}/twitter-image`]);
  expect(metadata.robots).toEqual({ index: false, follow: false });
  expect(metadata.referrer).toBe('no-referrer');
});

describe('unanswered recovery requests', () => {
  beforeEach(() => {
    jest.useFakeTimers({ doNotFake: ['queueMicrotask', 'nextTick'] });
    fetchMock.mockImplementationOnce((_url, init) => new Promise<Response>((_, reject) => {
      init?.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), { once: true });
    }));
  });
  afterEach(() => { jest.useRealTimers(); });

  async function start(action: string) {
    const { unmount } = render(await openPage());
    const copy = referralRecoveryCopy.es;
    const email = screen.getByLabelText(copy.email);
    const code = screen.getByLabelText(copy.code);
    fireEvent.change(email, { target: { value: 'owner@example.test' } });
    fireEvent.change(code, { target: { value: '1234567890ABCDEF' } });
    const button = screen.getByRole<HTMLButtonElement>('button', {
      name: action === 'request' ? copy.request : copy.redeem,
    });
    const submit = () => fireEvent(button.form!, Object.assign(
      new Event('submit', { bubbles: true, cancelable: true }), { submitter: button },
    ));
    submit();
    expect(button).toBeDisabled();
    return { email, code, button, submit, unmount, signal: fetchMock.mock.calls[0][1]?.signal };
  }

  it.each(['request', 'redeem'])('unlocks %s after 20 seconds and waits for a manual retry', async action => {
    const { email, code, button, submit, signal } = await start(action);
    await act(async () => { jest.advanceTimersByTime(19_999); });
    expect(button).toBeDisabled();
    await act(async () => { jest.advanceTimersByTime(1); });
    expect(screen.getByRole('alert')).toHaveTextContent(referralRecoveryCopy.es.error);
    expect(signal?.aborted).toBe(true);
    expect(email).not.toHaveAttribute('readonly');
    expect(code).not.toHaveAttribute('readonly');
    expect(code).toHaveValue('1234567890ABCDEF');
    expect(button).toBeEnabled();
    expect(fetchMock).toHaveBeenCalledTimes(1);

    fetchMock.mockResolvedValueOnce(reply(action === 'request' ? 202 : 400));
    await act(async () => { submit(); });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1][1]?.signal?.aborted).toBe(false);
    expect(jest.getTimerCount()).toBe(0);
  });

  it('cancels the request and its timer when leaving the page', async () => {
    const { unmount, signal } = await start('redeem');
    await act(async () => { unmount(); });
    expect(signal?.aborted).toBe(true);
    expect(jest.getTimerCount()).toBe(0);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

it.each(['request', 'redeem'])('keeps the submitted fields together during %s and clears stale feedback', async action => {
  const user = userEvent.setup();
  let resolve!: (response: Response) => void;
  fetchMock.mockReturnValueOnce(new Promise<Response>(done => { resolve = done; }));
  render(await openPage());
  const copy = referralRecoveryCopy.es;
  const email = screen.getByLabelText(copy.email);
  const code = screen.getByLabelText(copy.code);
  await user.type(email, 'first@example.test');
  await user.type(code, '1234567890ABCDEF');
  const button = screen.getByRole<HTMLButtonElement>('button', {
    name: action === 'request' ? copy.request : copy.redeem,
  });
  fireEvent(button.form!, Object.assign(new Event('submit', { bubbles: true, cancelable: true }), { submitter: button }));
  expect(JSON.parse(String(fetchMock.mock.lastCall?.[1]?.body))).toMatchObject({ action, email: 'first@example.test' });
  await user.type(email, 'x');
  await user.type(code, 'F');
  expect(email).toHaveValue('first@example.test');
  expect(code).toHaveValue('1234567890ABCDEF');
  resolve(reply(action === 'request' ? 202 : 400));
  expect(await screen.findByRole(action === 'request' ? 'status' : 'alert')).toHaveTextContent('15 minutos');
  await user.clear(email);
  await user.type(email, 'second@example.test');
  expect(email).toHaveValue('second@example.test');
  expect(code).toHaveValue('');
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('uses the matching submit button for Enter in each field and leaves composition alone', async () => {
  render(await openPage());
  const copy = referralRecoveryCopy.es;
  const email = screen.getByLabelText<HTMLInputElement>(copy.email);
  const code = screen.getByLabelText(copy.code);
  const request = screen.getByRole('button', { name: copy.request });
  const redeem = screen.getByRole('button', { name: copy.redeem });
  const submit = jest.fn();
  email.form!.requestSubmit = submit;
  fireEvent.change(email, { target: { value: 'owner@example.test' } });
  fireEvent.change(code, { target: { value: '1234567890ABCDEF' } });
  fireEvent.keyDown(code, { key: 'Enter', isComposing: true });
  fireEvent.keyDown(email, { key: 'Enter' });
  fireEvent.keyDown(code, { key: 'Enter' });
  expect(submit.mock.calls).toEqual([[request], [redeem]]);
});

it('prevents empty code Enter from falling through to a new email request', async () => {
  render(await openPage());
  const copy = referralRecoveryCopy.es;
  fireEvent.change(screen.getByLabelText(copy.email), { target: { value: 'owner@example.test' } });
  const code = screen.getByLabelText(copy.code);
  fireEvent.change(code, { target: { value: '   ' } });
  expect(fireEvent.keyDown(code, { key: 'Enter' })).toBe(false);
  expect(fetchMock).not.toHaveBeenCalled();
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
  expect(copy.requested).toContain('15');
  expect(copy.invalid).toContain('15');
  expect(JSON.parse(String(fetchMock.mock.lastCall?.[1]?.body))).toMatchObject({ action: 'request', locale });
});
