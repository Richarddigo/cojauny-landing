"use client";
import { useCallback, useLayoutEffect, useRef } from 'react';
import { measurementDimensions } from '@/lib/analytics';
import { useReportWebVitals } from 'next/web-vitals';
import { hasAnalyticsConsent } from '@/lib/consent';
import { readConsent } from '@/lib/consent-store';
import type { Locale } from '@/locales/config';

/** Consent-gated field measurements; no email, referral code or query string. */
export default function WebVitals({ locale }: { locale: Locale }) {
  // Next keeps each registered callback for the document lifetime.
  // Keep one identity and retire it when its layout leaves the page.
  const currentLocale = useRef<Locale | null>(null);
  useLayoutEffect(() => {
    currentLocale.current = locale;
    return () => { currentLocale.current = null; };
  }, [locale]);

  const report = useCallback<Parameters<typeof useReportWebVitals>[0]>((metric) => {
    const language = currentLocale.current;
    if (!language || !hasAnalyticsConsent(readConsent())) return;
    window.gtag?.('event', 'web_vital', {
      metric_name: metric.name,
      value: metric.name === 'CLS' ? Math.round(metric.value * 1000) : Math.round(metric.value),
      metric_id: metric.id,
      ...measurementDimensions(language),
      non_interaction: true,
    });
  }, []);
  useReportWebVitals(report);
  return null;
}
