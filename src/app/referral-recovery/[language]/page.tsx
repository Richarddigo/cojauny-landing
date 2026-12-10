import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReferralRecovery from '@/components/ReferralRecovery';
import { locales, type Locale } from '@/locales/config';
import { getLandingCopy } from '@/locales/copy';
import { referralRecoveryCopy } from '@/locales/referral-recovery';

export default async function RecoveryPage({ params }: { params: Promise<{ language: string }> }) {
  const { language } = await params;
  const locale = language as Locale;
  if (!locales.includes(locale)) notFound();
  const copy = referralRecoveryCopy[locale];
  return (
    <main className="mx-auto max-w-2xl space-y-6 px-4 py-12 sm:px-8">
      <Link href={locale === 'en' ? '/' : `/${locale}`} className="underline">{copy.back}</Link>
      <h1 className="text-3xl font-semibold text-white">{copy.title}</h1>
      <p className="text-studio-muted">{copy.intro}</p>
      <ReferralRecovery locale={locale} panelCopy={getLandingCopy(locale).referralPanel} />
    </main>
  );
}
