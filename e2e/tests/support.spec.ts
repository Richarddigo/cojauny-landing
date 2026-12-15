import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('English app support needs no cookie round trip in a German browser', async ({ request }) => {
  const response = await request.get('/en/support', {
    headers: { 'Accept-Language': 'de' },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(200);
  const headers = response.headers();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-frame-options']).toBe('SAMEORIGIN');
  expect(headers['set-cookie']).toContain('NEXT_LOCALE=en');
  expect(headers['set-cookie']).not.toContain('hero_variant=');
  const html = await response.text();
  expect(html).toMatch(/<html[^>]*lang="en"/);
  expect(html).toContain('<title>Cojauny app support');
  expect(html).toContain('rel="canonical" href="https://cojauny.com/support"');
  expect(html).toContain('href="mailto:support@cojauny.com"');
  expect(html).not.toMatch(/<script[^>]+src="[^"]*(?:googletagmanager|_vercel\/insights)/);
});

test('unprefixed support still negotiates language and respects consent', async ({ request }) => {
  const response = await request.get('/support', {
    headers: { 'Accept-Language': 'de' },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(307);
  expect(response.headers().location).toMatch(/\/de\/support$/);

  const explicit = await request.get('/en/support', {
    headers: { Cookie: 'NEXT_LOCALE=de; cojauny_analytics_consent=granted; hero_variant=savings' },
    maxRedirects: 0,
  });
  expect(explicit.status()).toBe(200);
  expect(explicit.headers()['set-cookie']).toContain('NEXT_LOCALE=en');
  expect(explicit.headers()['set-cookie']).toMatch(/hero_variant=(?:savings|trust);/);
});

for (const locale of ['en', 'es', 'de', 'fr']) {
  test(`${locale}: app support is reachable and accessible`, async ({ page }) => {
    await page.setExtraHTTPHeaders({ 'Accept-Language': locale });
    const path = locale === 'en' ? '/support' : `/${locale}/support`;
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    const banner = page.getByRole('dialog');
    await banner.getByRole('button').nth(1).click();
    const main = page.getByRole('main');
    await expect(main.getByRole('link', { name: 'support@cojauny.com' })).toHaveAttribute(
      'href',
      'mailto:support@cojauny.com',
    );
    const nav = main.getByRole('navigation');
    for (const target of [
      '/legal/privacy',
      '/account-deletion',
      '/legal/terms',
      '/legal/faq',
    ]) {
      const href = locale === 'en' ? target : `/${locale}${target}`;
      await expect(nav.locator(`a[href="${href}"]`)).toHaveCount(1);
    }
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://cojauny.com${path}`,
    );
    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(audit.violations).toEqual([]);
    await page.setViewportSize({ width: 320, height: 800 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(320);
    await nav.locator('a').filter({ hasText: /./ }).nth(1).click();
    await expect(page).toHaveURL(new RegExp('/account-deletion$'));
  });
}
