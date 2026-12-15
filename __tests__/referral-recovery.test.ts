/** @jest-environment node */
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { CookieJar, JSDOM } from 'jsdom';
import { createElement } from 'react';
import { NextRequest, after } from 'next/server';
import { Resend } from 'resend';
import { POST as recovery } from '../src/app/api/referral/recovery/route';
import { GET as stats } from '../src/app/api/referral/stats/route';
import { getDb } from '@/lib/db';
import { drainMailOutbox } from '@/lib/mail-outbox';
import { referralRecoveryRatelimit } from '@/lib/ratelimit';
import { createRecoveryCode } from '@/lib/referral-recovery';
import { referralRecoveryCopy } from '@/locales/referral-recovery';
import { getLandingCopy } from '@/locales/copy';
import { createReferralSession, REFERRAL_COOKIE, verifyReferralSession } from '@/lib/referral-session';
import { verifyBot } from '@/lib/verify-bot';

jest.mock('@/lib/db', () => ({ getDb: jest.fn() }));
jest.mock('@/lib/verify-bot', () => ({ verifyBot: jest.fn() }));
jest.mock('@/lib/ratelimit', () => ({ referralRecoveryRatelimit: { limit: jest.fn() } }));
jest.mock('next/server', () => ({ ...jest.requireActual('next/server'), after: jest.fn() }));
jest.mock('resend', () => ({ Resend: jest.fn() }));
jest.setTimeout(60_000);

const first = 'first@example.org';
const second = 'second@example.org';
const origin = 'https://cojauny.com';
const secret = 'synthetic-only-recovery-session-secret';
const send = jest.fn();
let pg: PGlite;
let firstOwner: string;
let secondOwner: string;

async function sql(strings: TemplateStringsArray, ...values: unknown[]) {
  const query = strings.reduce((result, part, index) => result + (index ? `$${index}` : '') + part, '');
  return (await pg.query(query, values)).rows;
}

function request(body: unknown, owner?: string, headerOrigin = origin) {
  return new NextRequest(`${origin}/api/referral/recovery`, {
    method: 'POST',
    headers: {
      origin: headerOrigin,
      ...(owner ? { cookie: `${REFERRAL_COOKIE}=${createReferralSession(owner)}` } : {})
    },
    body: JSON.stringify(body),
  });
}

function ask(email = first) {
  return recovery(request({ action: 'request', email, locale: 'es', cfTurnstileResponse: 'synthetic' }));
}

function redeem(email: string, code: string, owner?: string) {
  return recovery(request({ action: 'redeem', email, code }, owner));
}

async function activeCode(owner = firstOwner) {
  const rows = (await pg.query<{ challenge_id: string }>(
    'SELECT challenge_id FROM referral_recovery WHERE waitlist_id = $1', [owner],
  )).rows;
  return createRecoveryCode(rows[0].challenge_id);
}

async function responseDetails(response: Response) {
  return [response.status, await response.json(), response.headers.get('cache-control'), response.headers.get('set-cookie')];
}

beforeAll(async () => {
  pg = new PGlite();
  await pg.exec(readFileSync('schema.sql', 'utf8'));
  await pg.exec(readFileSync('database/migrations/20260930-mail-outbox.sql', 'utf8'));
  const migration = readFileSync('database/migrations/20261210-referral-recovery.sql', 'utf8');
  await pg.exec('DROP TRIGGER revoke_referral_recovery ON waitlist; DROP TABLE referral_recovery;');
  await pg.exec(migration);
  await pg.exec(migration);
});

beforeEach(async () => {
  jest.clearAllMocks();
  process.env.REFERRAL_SESSION_SECRET = secret;
  process.env.RESEND_API_KEY = 'synthetic-key';
  jest.mocked(getDb).mockReturnValue(sql as unknown as NonNullable<ReturnType<typeof getDb>>);
  jest.mocked(verifyBot).mockResolvedValue('ok');
  (referralRecoveryRatelimit?.limit as jest.Mock).mockResolvedValue({ success: true });
  jest.mocked(Resend).mockImplementation(() => ({ emails: { send } }) as unknown as Resend);
  send.mockResolvedValue({ data: { id: 'synthetic-delivery' }, error: null });
  await pg.exec('TRUNCATE waitlist, mail_outbox CASCADE');
  const users = await pg.query<{ id: string }>(
    "INSERT INTO waitlist(email, full_name) VALUES ($1, 'First'), ($2, 'Second') RETURNING id", [first, second],
  );
  [firstOwner, secondOwner] = users.rows.map(row => row.id);
  await pg.query('UPDATE referral_stats SET visits = 15, signups = 2 WHERE waitlist_id = $1', [firstOwner]);
});

afterAll(async () => { await pg?.close(); });

it('opens the owner panel in a second session using only the code from the queued email', async () => {
  // Keep the Node runtime for Next and PGlite. Mount the real client only inside this test.
  const dom = new JSDOM('', { url: `${origin}/referral-recovery/es` });
  const requester = new CookieJar();
  const recipient = new CookieJar();
  const environment = jest.replaceProperty(process, 'env', { ...process.env, NEXT_PUBLIC_TURNSTILE_SITE_KEY: '' });
  Object.assign(globalThis, { window: dom.window, document: dom.window.document });

  function session(jar: CookieJar): typeof fetch {
    return async (input, init) => {
      const url = new URL(String(input), origin);
      const headers = new Headers(init?.headers);
      headers.set('origin', origin);
      headers.set('cookie', jar.getCookieStringSync(url.href));
      const req = new NextRequest(url, { method: init?.method, body: init?.body, headers });
      if (url.href === `${origin}/api/referral/stats` && req.method === 'GET') return stats(req);
      if (url.href !== `${origin}/api/referral/recovery` || req.method !== 'POST') {
        throw new Error('Unexpected referral request');
      }
      const response = await recovery(req);
      const cookie = response.headers.get('set-cookie');
      if (cookie) jar.setCookieSync(cookie, url.href);
      return response;
    };
  }

  const fetchSpy = jest.spyOn(globalThis, 'fetch').mockImplementation(session(requester));
  try {
    const { fireEvent, render, cleanup } = await import('@testing-library/react/pure');
    const { default: ReferralRecovery } = await import('@/components/ReferralRecovery');
    const copy = referralRecoveryCopy.es;
    const panelCopy = getLandingCopy('es').referralPanel;
    const form = () => createElement(ReferralRecovery, { locale: 'es', panelCopy, hasOwnerSession: false });
    try {
      const sender = render(form());
      fireEvent.change(sender.getByLabelText(copy.email), { target: { value: first } });
      const button = sender.getByRole('button', { name: copy.request });
      // JSDOM does not set SubmitEvent.submitter for a click in this version.
      const submit = new dom.window.Event('submit', { bubbles: true, cancelable: true });
      fireEvent(button.closest('form')!, Object.assign(submit, { submitter: button }));
      expect(await sender.findByRole('status')).toHaveTextContent(copy.requested);
      sender.unmount();
      expect(after).toHaveBeenCalledTimes(1);
      const [deliver] = jest.mocked(after).mock.calls[0];
      if (typeof deliver !== 'function') throw new Error('Expected deferred outbox delivery');
      await deliver();
      expect(send).toHaveBeenCalledTimes(1);
      const [message] = send.mock.calls[0];
      expect(message.to).toBe(first);
      const mail = JSDOM.fragment(message.html);
      expect(mail.querySelector('a')?.href).toBe(dom.window.location.href);
      const code = mail.querySelector('p > strong')?.textContent;
      expect(code).toMatch(/^[\dA-F]{4}(?: [\dA-F]{4}){3}$/);

      fetchSpy.mockImplementation(session(recipient));
      const reader = render(form());
      fireEvent.change(reader.getByLabelText(copy.email), { target: { value: first } });
      fireEvent.change(reader.getByLabelText(copy.code), { target: { value: code } });
      fireEvent.click(reader.getByRole('button', { name: copy.redeem }));
      const { rows: [owner] } = await pg.query<{ referral_link: string }>(
        'SELECT referral_link FROM referral_stats WHERE waitlist_id = $1', [firstOwner],
      );
      expect(await reader.findByDisplayValue(owner.referral_link)).toHaveAccessibleName(panelCopy.yourLink);
      expect(reader.getByText(panelCopy.stats.visits).parentElement).toHaveTextContent(`15${panelCopy.stats.visits}`);
      expect(reader.getByText(panelCopy.stats.signups).parentElement).toHaveTextContent(`2${panelCopy.stats.signups}`);
      expect(recipient.getCookieStringSync(origin)).toContain(`${REFERRAL_COOKIE}=`);
      expect((await session(requester)('/api/referral/stats')).status).toBe(401);
    } finally {
      cleanup();
    }
  } finally {
    fetchSpy.mockRestore();
    environment.restore();
    dom.window.close();
    Reflect.deleteProperty(globalThis, 'document');
    Reflect.deleteProperty(globalThis, 'window');
  }
});

it('acknowledges known and unknown addresses alike and queues only one existing-owner message', async () => {
  const responses = await Promise.all([ask('missing@example.org'), ask(), ask('FIRST@example.org')]);
  for (const response of responses) {
    expect(await responseDetails(response)).toEqual([202, { success: true }, 'no-store', null]);
  }
  expect(after).toHaveBeenCalledTimes(3);
  const queued = (await pg.query<{ payload: object }>('SELECT payload FROM mail_outbox')).rows;
  const challenges = (await pg.query<{ challenge_id: string; waitlist_id: string }>('SELECT challenge_id, waitlist_id FROM referral_recovery')).rows;
  expect(challenges).toEqual([{ waitlist_id: firstOwner, challenge_id: expect.any(String) }]);
  expect(queued).toEqual([{ payload: { kind: 'referral-recovery', challengeId: challenges[0].challenge_id, locale: 'es' } }]);
  expect(send).not.toHaveBeenCalled();

  const code = await activeCode();
  expect(await drainMailOutbox()).toEqual({ sent: 1, pending: 0 });
  expect(send).toHaveBeenCalledTimes(1);
  const [message, options] = send.mock.calls[0];
  expect(options.idempotencyKey).toBe(`referral-recovery-${challenges[0].challenge_id}`);
  expect(message.to).toBe(first);
  expect(message.html).toContain(code.match(/.{4}/g)?.join(' '));
  expect(message.html.match(/href="([^"]+)"/g)).toEqual(['href="https://cojauny.com/referral-recovery/es"']);
  expect((await pg.query('SELECT id FROM mail_outbox')).rows).toHaveLength(0);
});

it.each([null, {}, { id: '' }, { id: '   ' }, { id: 42 }])(
  'retries both job types after the lease when the provider acknowledges with %j',
  async data => {
    await ask();
    const regularId = 'feedback-user-test';
    await pg.query('INSERT INTO mail_outbox (id, payload) VALUES ($1, $2)', [
      regularId, JSON.stringify({ from: 'sender@example.org', to: second, subject: 'Feedback', html: '<p>Thanks</p>' }),
    ]);
    const { rows: jobs } = await pg.query<{ id: string }>('SELECT id FROM mail_outbox ORDER BY id');
    expect(jobs).toHaveLength(2);
    const { rows: [challenge] } = await pg.query<{ challenge_id: string }>(
      'SELECT challenge_id FROM referral_recovery WHERE waitlist_id = $1', [firstOwner],
    );
    const expectedRequests = expect.arrayContaining([
      [expect.objectContaining({ to: second, subject: 'Feedback' }), { idempotencyKey: regularId }],
      [expect.objectContaining({ to: first, subject: referralRecoveryCopy.es.title }),
        { idempotencyKey: `referral-recovery-${challenge.challenge_id}` }],
    ]);
    send.mockResolvedValue({ data, error: null });
    expect(await drainMailOutbox()).toEqual({ sent: 0, pending: 2 });
    expect(send.mock.calls).toEqual(expectedRequests);
    const reserved = await pg.query(`
      SELECT id FROM mail_outbox WHERE sent_at IS NULL AND attempts = 1
        AND next_attempt_at BETWEEN now() + interval '4 minutes' AND now() + interval '5 minutes'
      ORDER BY id
    `);
    expect(reserved.rows).toEqual(jobs);
    expect(await drainMailOutbox()).toEqual({ sent: 0, pending: 0 });
    expect(send).toHaveBeenCalledTimes(2);

    await pg.exec("UPDATE mail_outbox SET next_attempt_at = now() - interval '1 second'");
    send.mockResolvedValue({ data: { id: 'accepted-by-provider' }, error: null });
    expect(await drainMailOutbox()).toEqual({ sent: 2, pending: 0 });
    expect(send).toHaveBeenCalledTimes(4);
    expect(send.mock.calls.slice(2)).toEqual(expectedRequests);
    const remaining = await pg.query('SELECT id, attempts, sent_at IS NOT NULL AS sent FROM mail_outbox');
    expect(remaining.rows).toEqual([{ id: regularId, attempts: 2, sent: true }]);
  },
);

it('does not send a queued signup notification erased while its batch was waiting', async () => {
  for (const kind of ['beta-user', 'beta-admin']) {
    await pg.query('INSERT INTO mail_outbox (id, payload) VALUES ($1, $2)', [
      `${kind}-${firstOwner}`, JSON.stringify({ to: first, subject: kind, html: '<p>Signup</p>' }),
    ]);
  }
  send.mockImplementationOnce(async () => {
    // One delivery is already in flight. Erasure cancels both durable jobs.
    await pg.query('SELECT anonymize_user_data($1)', [first]);
    return { data: { id: 'already-in-flight' }, error: null };
  });

  expect(await drainMailOutbox()).toEqual({ sent: 0, pending: 0 });
  expect(send).toHaveBeenCalledTimes(1);
  expect((await pg.query('SELECT id FROM mail_outbox')).rows).toHaveLength(0);
});

it('does not resend or acknowledge a batch already completed by a replacement worker', async () => {
  await ask();
  await pg.query('INSERT INTO mail_outbox (id, payload) VALUES ($1, $2)', [
    'feedback-user-test', JSON.stringify({ to: second, subject: 'Feedback', html: '<p>Thanks</p>' }),
  ]);
  let replacement;
  send.mockImplementationOnce(async () => {
    await pg.exec("UPDATE mail_outbox SET next_attempt_at = now() - interval '1 second'");
    replacement = await drainMailOutbox();
    return { data: { id: 'late-ack' }, error: null };
  });

  const previous = await drainMailOutbox();
  expect(replacement).toEqual({ sent: 2, pending: 0 });
  expect(previous).toEqual({ sent: 0, pending: 0 });
  expect(send).toHaveBeenCalledTimes(3);
  const keys = send.mock.calls.map(([, options]) => options.idempotencyKey);
  expect(new Set(keys).size).toBe(2);
  expect(keys.filter(key => key === keys[0])).toHaveLength(2);
  expect((await pg.query('SELECT id, attempts, sent_at IS NOT NULL AS sent FROM mail_outbox')).rows)
    .toEqual([{ id: 'feedback-user-test', attempts: 2, sent: true }]);
});

it.each(['ordinary', 'recovery'])('isolates a late %s confirmation after a failed retry', async kind => {
  if (kind === 'recovery') await ask();
  else await pg.query('INSERT INTO mail_outbox (id, payload) VALUES ($1, $2)', [
    'feedback-user-test', JSON.stringify({ to: second, subject: 'Feedback', html: '<p>Thanks</p>' }),
  ]);
  let replacement;
  send.mockImplementationOnce(async () => {
    await pg.exec("UPDATE mail_outbox SET next_attempt_at = now() - interval '1 second'");
    replacement = await drainMailOutbox();
    return { data: { id: 'late-ack' }, error: null };
  }).mockResolvedValueOnce({ data: null, error: { message: 'temporary failure' } });

  const previous = await drainMailOutbox();
  expect(replacement).toEqual({ sent: 0, pending: 1 });
  expect(previous).toEqual({ sent: 0, pending: 0 });
  const result = await pg.query('SELECT attempts, sent_at FROM mail_outbox');
  expect(result.rows).toEqual([{ attempts: 2, sent_at: null }]);
  await pg.exec("UPDATE mail_outbox SET next_attempt_at = now() - interval '1 second'");
  expect(await drainMailOutbox()).toEqual({ sent: 1, pending: 0 });
  expect(send).toHaveBeenCalledTimes(3);
  expect(send.mock.calls[0]).toEqual(send.mock.calls[1]);
  expect(send.mock.calls[1]).toEqual(send.mock.calls[2]);
});

it('leaves the unsent part of an expired batch pending for the next worker', async () => {
  for (const id of ['beta-user-test', 'feedback-user-test']) {
    await pg.query('INSERT INTO mail_outbox (id, payload) VALUES ($1, $2)', [
      id, JSON.stringify({ to: first, subject: id, html: '<p>Thanks</p>' }),
    ]);
  }
  send.mockImplementationOnce(async () => {
    await pg.exec("UPDATE mail_outbox SET next_attempt_at = now() - interval '1 second'");
    return { data: { id: 'accepted-first' }, error: null };
  });

  expect(await drainMailOutbox()).toEqual({ sent: 1, pending: 1 });
  expect(send).toHaveBeenCalledTimes(1);
  expect(await drainMailOutbox()).toEqual({ sent: 1, pending: 0 });
  expect(send).toHaveBeenCalledTimes(2);
  expect(send.mock.calls[0][1].idempotencyKey).not.toBe(send.mock.calls[1][1].idempotencyKey);
});

it.each(['expired', 'reclaimed'])('skips a recovery whose reservation is %s during owner lookup', async mode => {
  await ask();
  let delayed = false;
  let replacement;
  const delayOwnerLookup = async (strings: TemplateStringsArray, ...values: unknown[]) => {
    if (!delayed && strings.join(' ').includes('referral_recovery')) {
      delayed = true;
      await pg.exec("UPDATE mail_outbox SET next_attempt_at = now() - interval '1 second'");
      if (mode === 'reclaimed') replacement = await drainMailOutbox();
    }
    return sql(strings, ...values);
  };
  jest.mocked(getDb).mockReturnValueOnce(delayOwnerLookup as unknown as NonNullable<ReturnType<typeof getDb>>);

  const original = await drainMailOutbox();
  expect(delayed).toBe(true);
  expect(send).toHaveBeenCalledTimes(mode === 'reclaimed' ? 1 : 0);
  expect(original).toEqual({ sent: 0, pending: mode === 'reclaimed' ? 0 : 1 });
  if (mode === 'expired') replacement = await drainMailOutbox();
  expect(replacement).toEqual({ sent: 1, pending: 0 });
  expect(send).toHaveBeenCalledTimes(1);
});

it('retries the same recovery job when storing the provider acknowledgement fails', async () => {
  await ask();
  let failed = false;
  const failFirstDelete = async (strings: TemplateStringsArray, ...values: unknown[]) => {
    if (!failed && strings[0].includes('DELETE FROM mail_outbox')) {
      failed = true;
      throw new Error('Synthetic database interruption');
    }
    return sql(strings, ...values);
  };
  jest.mocked(getDb).mockReturnValueOnce(failFirstDelete as unknown as NonNullable<ReturnType<typeof getDb>>);
  expect(await drainMailOutbox()).toEqual({ sent: 0, pending: 1 });
  expect(failed).toBe(true);
  expect(await drainMailOutbox()).toEqual({ sent: 0, pending: 0 });
  await pg.exec("UPDATE mail_outbox SET next_attempt_at = now() - interval '1 second'");
  expect(await drainMailOutbox()).toEqual({ sent: 1, pending: 0 });
  expect(send).toHaveBeenCalledTimes(2);
  expect(send.mock.calls[1]).toEqual(send.mock.calls[0]);
  expect((await pg.query('SELECT id FROM mail_outbox')).rows).toHaveLength(0);
});

it('recovers in a clean browser after a missing owner without replacing the old session', async () => {
  const missingOwner = '00000000-0000-4000-8000-000000000001';
  const response = await stats(new NextRequest(`${origin}/api/referral/stats`, {
    headers: { cookie: `${REFERRAL_COOKIE}=${createReferralSession(missingOwner)}` },
  }));
  expect(response.status).toBe(404);
  expect(response.headers.get('cache-control')).toBe('no-store');
  expect(response.headers.get('set-cookie')).toBeNull();
  await ask();
  const code = await activeCode();
  expect(await responseDetails(await redeem(first, code, missingOwner))).toEqual([400, { success: false }, 'no-store', null]);
  const accepted = await redeem(first, code);
  expect(accepted.status).toBe(200);
  expect(verifyReferralSession(accepted.cookies.get(REFERRAL_COOKIE)?.value)).toBe(firstOwner);
});

it('creates the existing signed owner session and keeps anonymous and other-owner stats private', async () => {
  expect((await stats(new NextRequest(`${origin}/api/referral/stats?email=${first}`))).status).toBe(401);
  await ask();
  const code = await activeCode();
  expect((await redeem(second, code)).status).toBe(400);
  const differentOwner = await redeem(first, code, secondOwner);
  expect(await responseDetails(differentOwner)).toEqual([400, { success: false }, 'no-store', null]);
  const accepted = await redeem('FIRST@example.org', code.toLowerCase().match(/.{4}/g)!.join('-'));
  expect(accepted.status).toBe(200);
  const cookie = accepted.cookies.get(REFERRAL_COOKIE);
  expect(verifyReferralSession(cookie?.value)).toBe(firstOwner);
  expect(accepted.headers.get('set-cookie')).toContain('HttpOnly');
  expect(accepted.headers.get('set-cookie')).toContain('SameSite=strict');
  const recoveredStats = await stats(new NextRequest(`${origin}/api/referral/stats?email=${second}`, {
    headers: { cookie: `${REFERRAL_COOKIE}=${cookie?.value}` },
  }));
  expect(await recoveredStats.json()).toMatchObject({ data: [{ visits: 15, signups: 2 }] });

  const previousSession = await stats(new NextRequest(`${origin}/api/referral/stats`, {
    headers: { cookie: `${REFERRAL_COOKIE}=${createReferralSession(secondOwner)}` },
  }));
  expect(await previousSession.json()).toMatchObject({ data: [{ visits: 0, signups: 0 }] });
});

it('rejects invalid, expired and replayed codes and lets only one concurrent redemption consume a code', async () => {
  await ask();
  const code = await activeCode();
  const wrongCode = (code[0] === 'F' ? 'A' : 'F') + code.slice(1);
  expect(await responseDetails(await redeem(first, wrongCode))).toEqual([400, { success: false }, 'no-store', null]);
  await pg.exec("UPDATE referral_recovery SET expires_at = now() - interval '1 minute'");
  expect(await responseDetails(await redeem(first, code))).toEqual([400, { success: false }, 'no-store', null]);
  await ask();
  const renewed = await activeCode();
  expect(renewed).not.toBe(code);
  const results = await Promise.all([redeem(first, renewed), redeem(first, renewed)]);
  expect(results.map(response => response.status).sort()).toEqual([200, 400]);
  expect(await responseDetails(await redeem(first, renewed))).toEqual([400, { success: false }, 'no-store', null]);
  expect(await drainMailOutbox()).toEqual({ sent: 0, pending: 0 });
  expect(send).not.toHaveBeenCalled();
});

it('keeps a used code unavailable until expiry even if the redeeming browser lost its cookie', async () => {
  await ask();
  const original = await activeCode();
  expect(await drainMailOutbox()).toEqual({ sent: 1, pending: 0 });
  expect((await redeem(first, original)).status).toBe(200);
  expect(await responseDetails(await ask())).toEqual(await responseDetails(await ask('missing@example.org')));
  expect(await activeCode()).toBe(original);
  expect((await redeem(first, original)).status).toBe(400);
  expect((await pg.query('SELECT id FROM mail_outbox')).rows).toHaveLength(0);

  await pg.exec("UPDATE referral_recovery SET expires_at = now() - interval '1 second'");
  expect((await ask()).status).toBe(202);
  const renewed = await activeCode();
  expect(renewed).not.toBe(original);
  expect(await drainMailOutbox()).toEqual({ sent: 1, pending: 0 });
  expect(send).toHaveBeenCalledTimes(2);
  expect((await redeem(first, original)).status).toBe(400);
  expect((await redeem(first, renewed)).status).toBe(200);
});

it('revokes an outstanding recovery when erasure changes the address', async () => {
  await ask();
  const code = await activeCode();
  await pg.query('SELECT anonymize_user_data($1)', [first]);
  expect((await pg.query('SELECT challenge_id FROM referral_recovery')).rows).toHaveLength(0);
  expect((await redeem(first, code)).status).toBe(400);
  expect((await ask(`anon-${firstOwner}@example.com`)).status).toBe(202);
  expect((await pg.query('SELECT challenge_id FROM referral_recovery')).rows).toHaveLength(0);
  expect(await drainMailOutbox()).toEqual({ sent: 0, pending: 0 });
  expect(send).not.toHaveBeenCalled();
});

it('keeps rate limits, origin checks, bot checks and mutation failures independent of the address', async () => {
  const input = { action: 'request', email: first, locale: 'es' };
  expect((await recovery(request(input, undefined, 'https://unrelated.example.org'))).status).toBe(403);
  (referralRecoveryRatelimit?.limit as jest.Mock).mockResolvedValueOnce({ success: false });
  expect((await ask()).status).toBe(429);
  jest.mocked(verifyBot).mockResolvedValueOnce('invalid');
  expect((await ask()).status).toBe(400);
  await pg.exec('ALTER TABLE mail_outbox RENAME TO temp_mail_outbox');
  try {
    expect((await ask()).status).toBe(503);
    expect((await ask('missing@example.org')).status).toBe(503);
    expect((await pg.query('SELECT challenge_id FROM referral_recovery')).rows).toHaveLength(0);
  } finally {
    await pg.exec('ALTER TABLE temp_mail_outbox RENAME TO mail_outbox');
  }
});
