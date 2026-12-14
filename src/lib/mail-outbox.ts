import { Resend } from 'resend';
import { locales, type Locale } from '@/locales/config';
import { referralRecoveryCopy } from '@/locales/referral-recovery';
import { escapeHtml, wrapEmailHtml } from './email';
import { siteMetadata } from './site';
import { getDb } from './db';
import { createRecoveryCode, isRecoveryChallenge } from './referral-recovery';

type Mail = { from: string; to: string; subject: string; html: string; replyTo?: string };
type RecoveryMail = { kind: 'referral-recovery'; challengeId: string; locale: Locale };

async function prepareRecoveryMail(db: NonNullable<ReturnType<typeof getDb>>, job: RecoveryMail): Promise<Mail | null> {
  if (!isRecoveryChallenge(job.challengeId) || !locales.includes(job.locale)) return null;
  const [owner] = await db`
    SELECT w.email FROM referral_recovery r JOIN waitlist w ON w.id = r.waitlist_id
    WHERE r.challenge_id = ${job.challengeId}::uuid AND r.expires_at > now() AND r.used_at IS NULL
  ` as Array<{ email: string }>;
  if (!owner) return null;
  const copy = referralRecoveryCopy[job.locale];
  const code = createRecoveryCode(job.challengeId).match(/.{4}/g)?.join(' ');
  return {
    from: 'Cojauny <noreply@cojauny.com>',
    to: owner.email,
    subject: copy.title,
    html: wrapEmailHtml({
      badge: 'Cojauny',
      title: copy.title,
      bodyHtml: `<div lang="${job.locale}"><p>${escapeHtml(copy.emailIntro)}</p><p><strong>${code}</strong></p><p>${escapeHtml(copy.emailIgnore)}</p></div>`,
      cta: { label: copy.title, href: `${siteMetadata.url}/referral-recovery/${job.locale}` },
    }),
  };
}

export async function drainMailOutbox(): Promise<{ sent: number; pending: number }> {
  const db = getDb();
  if (!db || !process.env.RESEND_API_KEY) throw new Error('Mail delivery unavailable');
  const rows = await db`
    WITH candidates AS (
      SELECT id FROM mail_outbox WHERE sent_at IS NULL AND next_attempt_at <= now()
      ORDER BY created_at LIMIT 20 FOR UPDATE SKIP LOCKED
    )
    UPDATE mail_outbox m SET next_attempt_at = now() + interval '5 minutes', attempts = attempts + 1
    FROM candidates c WHERE m.id = c.id RETURNING m.id, m.payload
  ` as Array<{ id: string; payload: Mail | RecoveryMail }>;
  let sent = 0;
  let discarded = 0;
  const resend = new Resend(process.env.RESEND_API_KEY);
  for (const row of rows) {
    try {
      const job = row.payload;
      const recovery = 'kind' in job;
      const payload = recovery ? await prepareRecoveryMail(db, job) : job;
      if (!payload) {
        await db`DELETE FROM mail_outbox WHERE id = ${row.id}`;
        discarded++;
        continue;
      }
      const result = await resend.emails.send(payload, { idempotencyKey: row.id });
      const messageId = result.data?.id;
      if (result.error || typeof messageId !== 'string' || !messageId.trim()) {
        throw new Error('Delivery unconfirmed');
      }
      if (recovery) await db`DELETE FROM mail_outbox WHERE id = ${row.id}`;
      else await db`UPDATE mail_outbox SET sent_at = now() WHERE id = ${row.id}`;
      sent++;
    } catch { console.error('[mail-outbox] delivery pending'); }
  }
  return { sent, pending: rows.length - sent - discarded };
}
