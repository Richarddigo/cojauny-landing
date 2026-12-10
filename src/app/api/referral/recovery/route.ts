import { NextRequest, NextResponse, after } from 'next/server';
import { z } from 'zod';
import { localeValues } from '@/locales/config';
import { getDb } from '@/lib/db';
import { drainMailOutbox } from '@/lib/mail-outbox';
import { referralRecoveryRatelimit } from '@/lib/ratelimit';
import { recoveryReady, verifyRecoveryCode } from '@/lib/referral-recovery';
import { createReferralSession, REFERRAL_COOKIE, referralCookieOptions, verifyReferralSession } from '@/lib/referral-session';
import { readRequestJson, RequestBodyError } from '@/lib/request-body';
import { verifyBot } from '@/lib/verify-bot';

export const runtime = 'nodejs';

const allowedOrigins = new Set([
  'https://cojauny.com',
  'https://www.cojauny.com',
  'https://cojauny-landing.vercel.app',
  ...(process.env.SUBMISSION_ALLOWED_ORIGINS ?? '').split(',').map(value => value.trim()).filter(value => /^https:\/\//.test(value)),
]);

const emailSchema = z.string().trim().max(254).email().toLowerCase();
const recoveryInput = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('request'),
    email: emailSchema,
    locale: z.enum(localeValues),
    cfTurnstileResponse: z.string().max(2048).optional(),
  }),
  z.object({
    action: z.literal('redeem'),
    email: emailSchema,
    code: z.string().max(32).transform(value => value.replace(/[\s-]/g, '').toUpperCase()).pipe(z.string().regex(/^[\dA-F]{16}$/)),
  }),
]);

const reply = (data: { success: boolean }, status: number) =>
  NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin') ?? '';
  const isLoopback = process.env.NODE_ENV !== 'production' && /^http:\/\/(?:localhost|127\.0\.0\.1):\d+$/.test(origin);
  if (!allowedOrigins.has(origin) && !isLoopback) return reply({ success: false }, 403);

  let body: unknown;
  try {
    body = await readRequestJson(req);
  } catch (error) {
    return reply({ success: false }, error instanceof RequestBodyError ? error.status : 400);
  }
  const parsed = recoveryInput.safeParse(body);
  if (!parsed.success) return reply({ success: false }, 400);

  const input = parsed.data;
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!referralRecoveryRatelimit && process.env.NODE_ENV === 'production') return reply({ success: false }, 503);
  try {
    if (referralRecoveryRatelimit && !(await referralRecoveryRatelimit.limit(`${input.action}:${ip}`)).success) {
      return reply({ success: false }, 429);
    }
    const db = getDb();
    if (!db || !recoveryReady()) return reply({ success: false }, 503);

    if (input.action === 'request') {
      if (!process.env.RESEND_API_KEY) return reply({ success: false }, 503);
      const bot = await verifyBot(input.cfTurnstileResponse, ip);
      if (bot !== 'ok') return reply({ success: false }, bot === 'invalid' ? 400 : 503);

      // Serialize against address changes. An active challenge is never replaced by
      // an anonymous repeat request, and only issuance queues a new message.
      await db`
        WITH owner AS (
          SELECT w.id FROM waitlist w JOIN referral_stats rs ON rs.waitlist_id = w.id
          WHERE lower(w.email) = ${input.email}
            AND w.email <> 'anon-' || w.id::text || '@example.com'
          FOR UPDATE OF w
        ), issued AS (
          INSERT INTO referral_recovery (waitlist_id)
          SELECT id FROM owner
          ON CONFLICT (waitlist_id) DO UPDATE SET
            challenge_id = EXCLUDED.challenge_id, expires_at = EXCLUDED.expires_at, used_at = NULL
          WHERE referral_recovery.expires_at <= now()
          RETURNING challenge_id
        )
        INSERT INTO mail_outbox (id, payload)
        SELECT 'referral-recovery-' || challenge_id::text,
          jsonb_build_object('kind', 'referral-recovery', 'challengeId', challenge_id, 'locale', ${input.locale}::text)
        FROM issued
      `;
      after(() => drainMailOutbox().then(() => {}).catch(() => console.error('[referral/recovery] delivery pending')));
      return reply({ success: true }, 202);
    }

    const [challenge] = await db`
      SELECT r.challenge_id, r.waitlist_id FROM referral_recovery r
      JOIN waitlist w ON w.id = r.waitlist_id
      WHERE lower(w.email) = ${input.email} AND r.expires_at > now() AND r.used_at IS NULL
    ` as Array<{ challenge_id: string; waitlist_id: string }>;
    const matches = verifyRecoveryCode(challenge?.challenge_id ?? 'no-active-challenge', input.code);
    const currentOwner = verifyReferralSession(req.cookies.get(REFERRAL_COOKIE)?.value);
    if (!challenge || !matches || (currentOwner && currentOwner !== challenge.waitlist_id)) {
      return reply({ success: false }, 400);
    }

    const [used] = await db`
      UPDATE referral_recovery SET used_at = now()
      WHERE challenge_id = ${challenge.challenge_id}::uuid
        AND waitlist_id = ${challenge.waitlist_id}::uuid AND expires_at > now() AND used_at IS NULL
      RETURNING waitlist_id
    ` as Array<{ waitlist_id: string }>;
    if (!used) return reply({ success: false }, 400);

    const response = reply({ success: true }, 200);
    response.cookies.set(REFERRAL_COOKIE, createReferralSession(used.waitlist_id), referralCookieOptions);
    return response;
  } catch {
    console.error('[referral/recovery] unavailable');
    return reply({ success: false }, 503);
  }
}
