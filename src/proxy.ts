import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';

import { untranslatedBlogPaths } from './i18n/untranslatedBlogPaths';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);
const untranslatedArticleMiddleware = createMiddleware({
  ...routing,
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
});

const HERO_COOKIE = 'hero_variant';
const HERO_COOKIE_MAX_AGE = 60 * 60 * 24 * 90; // 90 days

function assignHeroVariant(request: NextRequest): 'trust' | 'savings' {
  const envVariant = process.env.NEXT_PUBLIC_HERO_VARIANT;
  if (envVariant === 'savings' || envVariant === 'trust') {
    return envVariant;
  }

  const existing = request.cookies.get(HERO_COOKIE)?.value;
  if (existing === 'savings' || existing === 'trust') {
    return existing;
  }

  return Math.random() < 0.5 ? 'trust' : 'savings';
}

export default function proxy(request: NextRequest) {
  // The root association must bypass locale routing and experiment cookies.
  if (request.nextUrl.pathname === '/apple-app-site-association') {
    return NextResponse.next();
  }
  // Social image URLs identify the asset language independently of page negotiation.
  if (/^\/(?:[^/]+\/)?(?:opengraph|twitter)-image$/.test(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  const response = untranslatedBlogPaths.has(request.nextUrl.pathname)
    ? untranslatedArticleMiddleware(request)
    : intlMiddleware(request);

  if (request.cookies.get('cojauny_analytics_consent')?.value !== 'granted') return response;
  const variant = assignHeroVariant(request);
  response.cookies.set(HERO_COOKIE, variant, {
    maxAge: HERO_COOKIE_MAX_AGE,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });

  return response;
}

export const config = {
  matcher: ['/((?!_next|api|referral-recovery/|.*\\..*|invite(?:/|$)).*)'],
};
