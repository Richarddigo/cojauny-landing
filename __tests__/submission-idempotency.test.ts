/** @jest-environment node */
import { PGlite } from '@electric-sql/pglite';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { NextRequest } from 'next/server';
import { POST as feedback } from '../src/app/api/feedback/route';
import { POST as referralVisit } from '../src/app/api/referral/visit/route';
import { getDb } from '@/lib/db';

jest.mock('@/lib/db', () => ({ getDb: jest.fn() }));
jest.mock('@/lib/verify-bot', () => ({ verifyBot: jest.fn().mockResolvedValue('ok') }));
jest.mock('@/lib/ratelimit', () => ({
  feedbackRatelimit: { limit: jest.fn().mockResolvedValue({ success: true }) },
  referralRatelimit: { limit: jest.fn().mockResolvedValue({ success: true }) },
}));
jest.mock('@/lib/mail-outbox', () => ({ drainMailOutbox: jest.fn() }));
jest.mock('next/server', () => ({ ...jest.requireActual('next/server'), after: jest.fn() }));

jest.setTimeout(60_000);

let pg: PGlite;
const migration = 'database/migrations/20261210-submission-deduplication.sql';
const feedbackInput = {
  email: 'synthetic@example.org',
  locale: 'es',
  name: 'Cojauny Demo',
  message: 'A synthetic support message.',
  usecase: 'feedback',
};

function request(path: string, body: unknown) {
  return new NextRequest(`https://cojauny.com/api/${path}`, {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { origin: 'https://cojauny.com' },
  });
}

async function sql(strings: TemplateStringsArray, ...values: unknown[]) {
  const query = strings.reduce((text, part, index) => text + (index ? `$${index}` : '') + part, '');
  return (await pg.query(query, values)).rows;
}

function mockDb(query = sql) {
  return query as unknown as NonNullable<ReturnType<typeof getDb>>;
}

async function counts() {
  const result = await pg.query<{ feedback: number; mail: number }>(`
    SELECT (SELECT count(*)::int FROM feedback) AS feedback,
           (SELECT count(*)::int FROM mail_outbox) AS mail
  `);
  return result.rows[0];
}

async function createReferral(email: string) {
  const result = await pg.query<{ referral_code: string }>(`
    INSERT INTO waitlist (email, full_name) VALUES ($1, 'Synthetic referral')
  `, [email]);
  expect(result.affectedRows).toBe(1);
  const stats = await pg.query<{ referral_code: string }>(`
    SELECT referral_code FROM referral_stats WHERE waitlist_id = (SELECT id FROM waitlist WHERE email = $1)
  `, [email]);
  return stats.rows[0].referral_code;
}

async function visits(code: string) {
  const result = await pg.query<{ visits: number }>('SELECT visits FROM referral_stats WHERE referral_code = $1', [code]);
  return result.rows[0].visits;
}

beforeAll(async () => {
  process.env.RESEND_API_KEY = 'test-key';
  process.env.FEEDBACK_TO_EMAIL = 'team@example.org';
  pg = new PGlite();
  await pg.exec(readFileSync('schema.sql', 'utf8'));
  await pg.exec(readFileSync('database/migrations/20260930-mail-outbox.sql', 'utf8'));
  await pg.exec(readFileSync(migration, 'utf8'));
});

beforeEach(async () => {
  await pg.exec('TRUNCATE feedback, mail_outbox, waitlist CASCADE');
  jest.mocked(getDb).mockReset().mockReturnValue(mockDb());
});

afterAll(async () => { await pg?.close(); });

it('queues one feedback and two notifications for simultaneous requests and later replays', async () => {
  const payload = { ...feedbackInput, submissionId: randomUUID() };
  const responses = await Promise.all([
    feedback(request('feedback', payload)),
    feedback(request('feedback', payload)),
  ]);
  responses.push(await feedback(request('feedback', { ...payload, cfTurnstileResponse: 'new-token' })));
  for (const response of responses) {
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
  }
  await pg.exec(readFileSync(migration, 'utf8'));
  expect(await counts()).toEqual({ feedback: 1, mail: 2 });
});

it('reuses the saved feedback after an ambiguous committed response and rejects changed identity or content', async () => {
  const payload = { ...feedbackInput, submissionId: randomUUID() };
  jest.mocked(getDb).mockReturnValueOnce(mockDb(async (strings, ...values) => {
    await sql(strings, ...values);
    throw new Error('Synthetic loss of database response after commit');
  }));
  expect((await feedback(request('feedback', payload))).status).toBe(503);
  expect(await counts()).toEqual({ feedback: 1, mail: 2 });
  expect((await feedback(request('feedback', payload))).status).toBe(200);
  for (const patch of [{ email: 'different@example.org' }, { message: 'Another synthetic support message.' }]) {
    const response = await feedback(request('feedback', { ...payload, ...patch }));
    expect(response.status).toBe(409);
    expect(await response.json()).toEqual({ error: 'Unable to submit feedback.' });
  }
  expect(await counts()).toEqual({ feedback: 1, mail: 2 });
});

it('keeps new keyed submissions and old clients independent', async () => {
  const submissions = [feedbackInput, feedbackInput, ...Array.from({ length: 2 }, () => ({
    ...feedbackInput,
    submissionId: randomUUID(),
  }))];
  for (const input of submissions) {
    expect((await feedback(request('feedback', input))).status).toBe(200);
  }
  expect((await feedback(request('feedback', { ...feedbackInput, submissionId: 'invalid' }))).status).toBe(422);
  expect(await counts()).toEqual({ feedback: 4, mail: 8 });
});

it('rolls back feedback when queuing fails and lets the same request retry', async () => {
  const payload = { ...feedbackInput, submissionId: randomUUID() };
  await pg.exec('ALTER TABLE mail_outbox RENAME TO temporary_outbox');
  try {
    expect((await feedback(request('feedback', payload))).status).toBe(503);
    expect((await pg.query('SELECT id FROM feedback')).rows).toHaveLength(0);
  } finally {
    await pg.exec('ALTER TABLE temporary_outbox RENAME TO mail_outbox');
  }
  expect((await feedback(request('feedback', payload))).status).toBe(200);
  expect(await counts()).toEqual({ feedback: 1, mail: 2 });
});

it('counts an operation once per referral, keeping distinct visits and legacy requests', async () => {
  const referralCode = await createReferral('first@example.org');
  const anotherCode = await createReferral('second@example.org');
  const visitId = randomUUID();
  const payload = { referralCode, visitId };
  const responses = await Promise.all([
    referralVisit(request('referral/visit', payload)),
    referralVisit(request('referral/visit', payload)),
    referralVisit(request('referral/visit', { referralCode: anotherCode, visitId })),
  ]);
  for (const response of responses) {
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
  }
  expect(await visits(referralCode)).toBe(1);
  expect(await visits(anotherCode)).toBe(1);
  expect((await referralVisit(request('referral/visit', { referralCode, visitId: randomUUID() }))).status).toBe(200);
  expect((await referralVisit(request('referral/visit', { referralCode }))).status).toBe(200);
  expect((await referralVisit(request('referral/visit', { referralCode, visitId: 'invalid' }))).status).toBe(400);
  expect((await referralVisit(request('referral/visit', { referralCode: '', visitId }))).status).toBe(400);
  expect((await referralVisit(request('referral/visit', { referralCode: referralCode + 'Z', visitId }))).status).toBe(404);
  expect(await visits(referralCode)).toBe(3);
  expect((await pg.query('SELECT request_id FROM referral_visit_requests')).rows).toHaveLength(3);
});
