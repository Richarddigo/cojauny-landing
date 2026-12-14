'use client';

import { useCallback, useRef, useState, type FormEvent } from 'react';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import type { ReferralPanelCopy } from '@/locales/copy';
import type { Locale } from '@/locales/config';
import { referralRecoveryCopy } from '@/locales/referral-recovery';
import ReferralPanel from './ReferralPanel';

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

interface ReferralRecoveryProps {
  locale: Locale;
  panelCopy: ReferralPanelCopy;
  hasOwnerSession: boolean;
}

export default function ReferralRecovery({ locale, panelCopy, hasOwnerSession }: ReferralRecoveryProps) {
  const copy = referralRecoveryCopy[locale];
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<'form' | 'requested' | 'open' | 'invalid' | 'error' | 'statsUnavailable' | 'sessionEnded' | 'ownerMissing'>(
    hasOwnerSession ? 'open' : 'form',
  );
  const botCheck = useRef<TurnstileInstance>(null);
  const submitting = useRef(false);
  const redeemButton = useRef<HTMLButtonElement>(null);
  const onStatsError = useCallback((status?: number) => {
    if (status === 404) setResult('ownerMissing');
    else setResult(status === 401 ? 'sessionEnded' : 'statsUnavailable');
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const action = submitter?.getAttribute('value') === 'request' ? 'request' : 'redeem';
    if (action === 'request' && siteKey && !token) return;
    submitting.current = true;
    setBusy(true);
    setResult('form');
    try {
      const response = await fetch('/api/referral/recovery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(action === 'request'
          ? { action, email, locale, cfTurnstileResponse: token }
          : { action, email, code }),
      });
      if (response.ok) {
        setResult(action === 'request' ? 'requested' : 'open');
        if (action === 'redeem') setCode('');
      } else {
        setResult(action === 'redeem' && response.status === 400 ? 'invalid' : 'error');
      }
    } catch {
      setResult('error');
    } finally {
      if (action === 'request') {
        botCheck.current?.reset();
        setToken('');
      }
      setBusy(false);
      submitting.current = false;
    }
  }

  if (result === 'open') return <ReferralPanel email={email} copy={panelCopy} onLoadError={onStatsError} />;
  if (result === 'ownerMissing') return <p role="alert">{copy.ownerMissing}</p>;
  if (result === 'statsUnavailable') {
    return (
      <div className="space-y-4">
        <p role="alert">{copy.error}</p>
        <button type="button" className="rounded-xl border border-white/20 px-4 py-3 font-semibold"
          onClick={() => setResult('open')}>{copy.retryStats}</button>
      </div>
    );
  }

  return (
    <>
      <p className="text-studio-muted">{copy.intro}</p>
      <form method="dialog" onSubmit={submit}
        className="space-y-5 rounded-3xl border border-white/8 bg-studio-surface p-6 sm:p-8"
        aria-busy={busy}>
        <div className="space-y-2">
          <label htmlFor="referral-recovery-email">{copy.email}</label>
          <input id="referral-recovery-email" type="email" autoComplete="email" required maxLength={254}
            value={email} onChange={(event) => setEmail(event.target.value)}
            className="block w-full rounded-xl border border-white/20 bg-studio-surface-2 px-4 py-3" />
        </div>
        {siteKey && <Turnstile ref={botCheck} siteKey={siteKey} onSuccess={setToken}
          onExpire={() => setToken('')} onError={() => setToken('')} />}
        <button type="submit" value="request" disabled={busy || Boolean(siteKey && !token)}
          className="w-full rounded-xl border border-white/20 px-4 py-3 font-semibold disabled:opacity-70">
          {copy.request}
        </button>
        {result === 'requested' && <p role="status">{copy.requested}</p>}
        <div className="space-y-2">
          <label htmlFor="referral-recovery-code">{copy.code}</label>
          <input id="referral-recovery-code" type="text" autoComplete="one-time-code" maxLength={32}
            spellCheck={false} autoCapitalize="characters" value={code}
            onChange={(event) => setCode(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && code.trim() && !busy && redeemButton.current) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit(redeemButton.current);
              }
            }}
            className="block w-full rounded-xl border border-white/20 bg-studio-surface-2 px-4 py-3" />
        </div>
        <button ref={redeemButton} type="submit" value="redeem" disabled={busy || !code.trim()}
          className="w-full rounded-xl bg-action px-4 py-3 font-semibold text-white disabled:opacity-70">
          {copy.redeem}
        </button>
        {(result === 'error' || result === 'invalid' || result === 'sessionEnded') && <p role="alert">{copy[result]}</p>}
      </form>
    </>
  );
}
