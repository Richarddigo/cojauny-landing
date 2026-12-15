import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { siteMetadata } from '@/lib/site';
import { defaultLocale, locales, type Locale } from '@/locales/config';
import { referralRecoveryCopy } from '@/locales/referral-recovery';
import '@/styles/globals.css';
import '@/styles/travel-guide.css';

export async function generateMetadata({ params }: { params: Promise<{ language: string }> }): Promise<Metadata> {
  const { language } = await params;
  if (!locales.includes(language as Locale)) notFound();
  const imageBase = language === defaultLocale ? siteMetadata.url : `${siteMetadata.url}/${language}`;
  return {
    metadataBase: new URL(siteMetadata.url),
    title: referralRecoveryCopy[language as Locale].title,
    openGraph: { images: [`${imageBase}/opengraph-image`] },
    twitter: { images: [`${imageBase}/twitter-image`] },
    robots: { index: false, follow: false },
    referrer: 'no-referrer',
  };
}

export default async function RecoveryLayout({ children, params }: { children: ReactNode; params: Promise<{ language: string }> }) {
  const { language } = await params;
  if (!locales.includes(language as Locale)) notFound();
  // The recovery document stays separate from the analytics-enabled landing layout.
  return <html lang={language}><body className="bg-studio-bg font-sans antialiased text-studio-text">{children}</body></html>;
}
