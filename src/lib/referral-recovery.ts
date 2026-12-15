import { createHmac, timingSafeEqual } from 'node:crypto';

const challengePattern = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i;

export function recoveryReady(): boolean {
  return (process.env.REFERRAL_SESSION_SECRET?.length ?? 0) >= 32;
}

export function isRecoveryChallenge(value: unknown): value is string {
  return typeof value === 'string' && challengePattern.test(value);
}

export function createRecoveryCode(challengeId: string): string {
  const secret = process.env.REFERRAL_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error('Referral recovery is unavailable');
  return createHmac('sha256', secret)
    .update('cojauny:referral-recovery:v1:')
    .update(challengeId)
    .digest('hex')
    .slice(0, 16)
    .toUpperCase();
}

export function verifyRecoveryCode(challengeId: string, code: string): boolean {
  return /^[\dA-F]{16}$/.test(code) &&
    timingSafeEqual(Buffer.from(code, 'hex'), Buffer.from(createRecoveryCode(challengeId), 'hex'));
}
