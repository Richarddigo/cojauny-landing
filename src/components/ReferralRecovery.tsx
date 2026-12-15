'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import type { ReferralPanelCopy } from '@/locales/copy';
import type { Locale } from '@/locales/config';
import { referralRecoveryCopy } from '@/locales/referral-recovery';
import ReferralPanel from './ReferralPanel';

const recoveryTimeoutMs = 20_000;
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

interface ReferralRecoveryProps {
  locale: Locale;
  panelCopy: ReferralPanelCopy;
  hasOwnerSession: boolean;
}

function submitOnEnter(event: KeyboardEvent<HTMLInputElement>, button: HTMLButtonElement | null) {
  if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
  event.preventDefault();
  if (button && !button.disabled) event.currentTarget.form?.requestSubmit(button);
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
  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => {
    pending.current?.abort();
    pending.current = null;
  }, []);
  const requestButton = useRef<HTMLButtonElement>(null);
  const redeemButton = useRef<HTMLButtonElement>(null);
  const onStatsError = useCallback((status?: number) => {
    if (status === 404) setResult('ownerMissing');
    else setResult(status === 401 ? 'sessionEnded' : 'statsUnavailable');
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const action = submitter?.getAttribute('value') === 'request' ? 'request' : 'redeem';
    if (action === 'request' && siteKey && !token) return;
    if (action === 'redeem' && !code.trim()) return;
    const controller = new AbortController();
    pending.current = controller;
    const timeout = setTimeout(() => controller.abort(), recoveryTimeoutMs);
    setBusy(true);
    setResult('form');
    try {
      const response = await fetch('/api/referral/recovery', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(action === 'request'
          ? { action, email, locale, cfTurnstileResponse: token }
          : { action, email, code }),
      });
      if (pending.current !== controller) return;
      if (response.ok) {
        setResult(action === 'request' ? 'requested' : 'open');
        if (action === 'redeem') setCode('');
      } else {
        setResult(action === 'redeem' && response.status === 400 ? 'invalid' : 'error');
      }
    } catch {
      if (pending.current === controller) setResult('error');
    } finally {
      clearTimeout(timeout);
      if (pending.current === controller) {
        pending.current = null;
        setBusy(false);
        if (action === 'request') {
          setToken('');
          botCheck.current?.reset();
        }
      }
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
            value={email} readOnly={busy}
            onChange={(event) => {
              setEmail(event.target.value);
              setCode('');
              setResult('form');
            }}
            onKeyDown={(event) => submitOnEnter(event, requestButton.current)}
            className="block w-full rounded-xl border border-white/20 bg-studio-surface-2 px-4 py-3" />
        </div>
        {siteKey && <Turnstile ref={botCheck} siteKey={siteKey} onSuccess={setToken}
          onExpire={() => setToken('')} onError={() => setToken('')} />}
        <button ref={requestButton} type="submit" value="request" disabled={busy || Boolean(siteKey && !token)}
          className="w-full rounded-xl border border-white/20 px-4 py-3 font-semibold disabled:opacity-70">
          {copy.request}
        </button>
        {result === 'requested' && <p role="status">{copy.requested}</p>}
        <div className="space-y-2">
          <label htmlFor="referral-recovery-code">{copy.code}</label>
          <input id="referral-recovery-code" type="text" autoComplete="one-time-code" maxLength={32}
            spellCheck={false} autoCapitalize="characters" value={code}
            readOnly={busy}
            onChange={(event) => {
              setCode(event.target.value);
              if (result === 'invalid' || result === 'error') setResult('form');
            }}
            onKeyDown={(event) => submitOnEnter(event, redeemButton.current)}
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
