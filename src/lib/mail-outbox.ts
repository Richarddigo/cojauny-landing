import { Resend } from 'resend';
import { locales, type Locale } from '@/locales/config';
import { referralRecoveryCopy } from '@/locales/referral-recovery';
import { escapeHtml, wrapEmailHtml } from './email';
import { siteMetadata } from './site';
import { getDb } from './db';
import { createRecoveryCode, isRecoveryChallenge } from './referral-recovery';

type Mail = { from: string; to: string; subject: string; html: string; replyTo?: string };
type RecoveryMail = { kind: 'referral-recovery'; challengeId: string; locale: Locale };

function prepareRecoveryMail(job: RecoveryMail, email: string): Mail {
  const copy = referralRecoveryCopy[job.locale];
  const code = createRecoveryCode(job.challengeId).match(/.{4}/g)?.join(' ');
  return {
    from: 'Cojauny <noreply@cojauny.com>',
    to: email,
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
    FROM candidates c WHERE m.id = c.id RETURNING m.id, m.attempts
  ` as Array<{ id: string; attempts: number }>;
  let sent = 0;
  let pending = 0;
  const resend = new Resend(process.env.RESEND_API_KEY);
  for (const row of rows) {
    try {
      // Earlier sends can outlive the reservation or an erasure request.
      // Load private content only when this job is still ours to send.
      const [current] = await db`
        SELECT CASE WHEN next_attempt_at > now() THEN payload END AS payload FROM mail_outbox
        WHERE id = ${row.id} AND attempts = ${row.attempts}
          AND sent_at IS NULL
      ` as Array<{ payload: Mail | RecoveryMail | null }>;
      if (!current) continue;
      const job = current.payload;
      if (!job) {
        // This attempt expired without a successor. Leave the job due.
        pending++;
        continue;
      }
      const recovery = 'kind' in job;
      let payload: Mail | null = null;
      if (!recovery) {
        payload = job;
      } else if (isRecoveryChallenge(job.challengeId) && locales.includes(job.locale)) {
        // Recheck the reservation in the owner lookup itself. A missing
        // challenge revokes delivery, but a lost reservation is not ours to delete.
        const [owner] = await db`
          SELECT m.next_attempt_at > now() AS active, w.email
          FROM mail_outbox m
          LEFT JOIN referral_recovery r ON r.challenge_id = ${job.challengeId}::uuid
            AND r.expires_at > now() AND r.used_at IS NULL AND m.next_attempt_at > now()
          LEFT JOIN waitlist w ON w.id = r.waitlist_id
          WHERE m.id = ${row.id} AND m.attempts = ${row.attempts} AND m.sent_at IS NULL
        ` as Array<{ active: boolean; email: string | null }>;
        if (!owner) continue;
        if (!owner.active) {
          pending++;
          continue;
        }
        if (owner.email) payload = prepareRecoveryMail(job, owner.email);
      }
      if (!payload) {
        await db`
          DELETE FROM mail_outbox WHERE id = ${row.id} AND attempts = ${row.attempts} AND sent_at IS NULL
        `;
        continue;
      }
      const result = await resend.emails.send(payload, { idempotencyKey: row.id });
      const messageId = result.data?.id;
      if (result.error || typeof messageId !== 'string' || !messageId.trim()) {
        throw new Error('Delivery unconfirmed');
      }
      // An acknowledgement belongs to one attempt. A later worker may
      // already have reclaimed or completed the same durable job.
      const confirmed = recovery
        ? await db`
            DELETE FROM mail_outbox WHERE id = ${row.id} AND attempts = ${row.attempts} AND sent_at IS NULL
            RETURNING id
          `
        : await db`
            UPDATE mail_outbox SET sent_at = now()
            WHERE id = ${row.id} AND attempts = ${row.attempts} AND sent_at IS NULL
            RETURNING id
          `;
      sent += confirmed.length;
    } catch {
      pending++;
      console.error('[mail-outbox] delivery pending');
    }
  }
  return { sent, pending };
}
