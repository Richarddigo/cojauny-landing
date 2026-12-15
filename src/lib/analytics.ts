import { locales } from '@/locales/config';
import { readConsent } from './consent-store';
import { hasAnalyticsConsent } from './consent';
import type { HeroVariant } from '@/lib/heroVariant';

export type BetaSignupSource = 'hero' | 'full_form';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Read only after consent, at event time (before a deferred provider import).
export function measurementDimensions(lang = document.documentElement.lang) {
  const locale = locales.find(value => value === lang.toLowerCase()) ?? 'unknown';
  const narrow = window.matchMedia?.('(max-width: 767px)').matches;
  const device = narrow === undefined ? 'unknown' : narrow ? 'mobile' : 'desktop';
  return { locale, device };
}

function readHeroVariantFromCookie(): HeroVariant {
  if (typeof document === 'undefined') {
    return 'trust';
  }

  const match = document.cookie.match(/(?:^|;\s*)hero_variant=(trust|savings)/);
  return match?.[1] === 'savings' ? 'savings' : 'trust';
}

/** Fires a conversion event when a beta signup succeeds. No-op without analytics consent/scripts. */
export function trackBetaSignup(source: BetaSignupSource): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent(readConsent())) {
    return;
  }

  const heroVariant = readHeroVariantFromCookie();
  const dimensions = measurementDimensions();

  window.gtag?.('event', 'beta_signup', {
    event_category: 'conversion',
    event_label: source,
    ...dimensions,
    hero_variant: heroVariant,
  });

  void import('@vercel/analytics')
    .then(({ track }) => {
      if (!hasAnalyticsConsent(readConsent())) return;
      track('beta_signup', { source, hero_variant: heroVariant, ...dimensions });
    })
    .catch(() => {
      // Optional dependency path — ignore if unavailable
    });
}

/** Records which hero copy arm was shown (trust vs savings experiment). */
export function trackHeroVariant(variant: HeroVariant): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent(readConsent())) {
    return;
  }

  const dimensions = measurementDimensions();
  window.gtag?.('event', 'hero_variant_impression', {
    ...dimensions,
    event_category: 'experiment',
    event_label: variant,
  });

  void import('@vercel/analytics')
    .then(({ track }) => {
      if (!hasAnalyticsConsent(readConsent())) return;
      track('hero_variant_impression', { variant, ...dimensions });
    })
    .catch(() => {
      // Optional dependency path — ignore if unavailable
    });
}

export function trackSignupStep(step: 'start' | 'error', source: BetaSignupSource): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent(readConsent())) return;
  window.gtag?.('event', `beta_signup_${step}`, {
    source,
    ...measurementDimensions(),
    hero_variant: readHeroVariantFromCookie(),
  });
}
