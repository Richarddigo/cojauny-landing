import { expect, test } from '@playwright/test';
import { load } from 'cheerio';

const domain = 'https://cojauny.com';
const locales = ['en', 'es', 'de', 'fr'];
const pagePaths = [
  '',
  '/blog',
  '/blog/share-airport-ride',
  '/airports',
  '/airports/madrid-barajas',
  '/support',
  '/account-deletion',
  '/docs/sdk-plan',
  '/legal/acceptable-use',
  '/legal/cookies',
  '/legal/faq',
  '/legal/privacy',
  '/legal/subprocessors',
  '/legal/terms',
];

for (const locale of locales) {
  test('page and share metadata agree for ' + locale, async ({ request }) => {
    const prefix = locale === 'en' ? '' : '/' + locale;
    for (const suffix of pagePaths) {
      const path = prefix + suffix;
      const response = await request.get(path || '/', {
        headers: { 'Accept-Language': locale },
        maxRedirects: 0,
      });
      expect(response.status(), path).toBe(200);
      const html = load(await response.text());
      const canonical = html('link[rel="canonical"]');
      expect(canonical.length, path).toBe(1);
      expect(canonical.attr('href'), path).toBe(domain + path);
      expect(html('meta[property="og:url"]').attr('content'), path).toBe(domain + path);
      expect(html('html').attr('lang'), path).toBe(locale);
    }
  });

  test('social cards are direct PNGs for ' + locale, async ({ request }) => {
    const response = await request.get(locale === 'en' ? '/' : '/' + locale, {
      headers: { 'Accept-Language': locale },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(200);
    const html = load(await response.text());
    for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
      const destination = new URL(html(selector).attr('content') ?? '');
      expect(destination.origin).toBe(domain);
      expect(destination.pathname).toMatch(new RegExp('^/' + locale + '/'));
      const path = destination.pathname + destination.search;
      const image = await request.get(path, { headers: { 'Accept-Language': 'fr' }, maxRedirects: 0 });
      expect(image.status()).toBe(200);
      expect(image.headers()['content-type']).toContain('image/png');
      const body = await image.body();
      expect(body.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
      expect([body.readUInt32BE(16), body.readUInt32BE(20)]).toEqual([1200, 630]);
      if (locale === 'en') {
        const legacy = await request.get(destination.pathname.slice(3) + destination.search, {
          headers: { 'Accept-Language': 'fr' },
          maxRedirects: 0,
        });
        expect(legacy.status()).toBe(200);
        expect(await legacy.body()).toEqual(body);
      }
    }
  });
}
