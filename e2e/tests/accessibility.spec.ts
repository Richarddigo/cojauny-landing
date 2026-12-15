import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const locale of ['en', 'es', 'de', 'fr']) {
  test(`${locale}: language, layout and WCAG checks`, async ({ page, request }) => {
    const path = locale === 'en' ? '/' : `/${locale}`;
    const response = await request.get(path, { headers: { 'Accept-Language': locale } });
    expect(await response.text()).toMatch(new RegExp(`<html[^>]*lang="${locale}"`));
    // Audit stable colors, not intermediate opacity frames during entrance animations.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    // Audit the real optimized first-visit banner before dismissing it. A
    // transform utility surviving CSS minification must not hide its message.
    const originalViewport = page.viewportSize();
    const banner = page.getByRole('dialog');
    await expect(banner).toBeVisible();
    for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      for (const element of [banner, banner.locator('p').first(), ...await banner.getByRole('button').all()]) {
        await expect.poll(async () => (await element.boundingBox())?.x ?? -1).toBeGreaterThanOrEqual(0);
        await expect.poll(async () => {
          const bounds = await element.boundingBox();
          return bounds ? bounds.x + bounds.width : Infinity;
        }).toBeLessThanOrEqual(viewport.width + 1);
      }
    }
    if (originalViewport) await page.setViewportSize(originalViewport);
    await page.getByRole('dialog').getByRole('button').nth(1).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await page.addStyleTag({ content: '.cv-auto { content-visibility: visible !important; }' });
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);
    await page.setViewportSize({ width: 320, height: 800 });
    // The mobile layout also reacts to matchMedia; wait for that resize render.
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth), { timeout: 3000 }).toBeLessThanOrEqual(320);
  });
}

test('cookie preferences can be reopened and analytics revoked', async ({ page }) => {
  await page.goto('/es');
  const banner = page.getByRole('dialog');
  await banner.getByRole('button').first().click();
  await expect(banner).toBeHidden();
  const preferences = page.getByRole('button', { name: 'Preferencias de cookies' });
  // Let offscreen sections lay out before WebKit checks the click target.
  await preferences.scrollIntoViewIfNeeded();
  await preferences.click();
  await expect(banner).toBeVisible();
  await banner.getByRole('button').nth(1).click();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('cojauny-consent-v2') ?? '{}').analytics)).toBe(false);
});

test('brand links announce Cojauny once at compact and wide widths', async ({ page }) => {
  await page.goto('/es');

  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const role of ['banner', 'contentinfo'] as const) {
      await expect(
        page.getByRole(role).getByRole('link', { name: 'Cojauny', exact: true })
      ).toHaveAttribute('href', '/es');
    }
  }
});

const transferLocales = ['en', 'es', 'de', 'fr'];
const transferPath = (locale: string) => `${locale === 'en' ? '' : `/${locale}`}/blog/airport-transfer-options`;

for (const locale of transferLocales) {
  test(`${locale}: airport transfer guide is accessible and reaches the local beta`, async ({ page, request }) => {
    const path = transferPath(locale);
    const canonical = `https://cojauny.com${path}`;
    const home = locale === 'en' ? '/' : `/${locale}`;
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    await page.getByRole('dialog').getByRole('button').nth(1).click();
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);

    const article = page.getByRole('article');
    await expect(article.getByRole('heading', { level: 2 })).toHaveCount(6);
    await expect(article.getByRole('listitem')).toHaveCount(3);
    await expect(article.getByRole('link', { name: /Aena/ })).toHaveAttribute(
      'href',
      `https://www.aena.es/${locale === 'es' ? 'es' : 'en'}/adolfo-suarez-madrid-barajas.html`
    );
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
    for (const alternate of [...transferLocales, 'x-default']) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${alternate}"]`)).toHaveAttribute(
        'href', `https://cojauny.com${transferPath(alternate === 'x-default' ? 'en' : alternate)}`
      );
    }
    const preview = page.locator('meta[property="og:image"]');
    const previewUrl = new URL((await preview.getAttribute('content')) ?? '');
    const image = await request.get(previewUrl.pathname);
    expect(image.ok()).toBe(true);
    expect(image.headers()['content-type']).toContain('image/');
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', /Cojauny/);
    const headline = await article.getByRole('heading', { level: 1 }).innerText();
    expect(await page.title()).toContain(headline);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(JSON.parse(await page.locator(`#ld-article-${locale}-airport-transfer-options`).innerText())).toMatchObject({
      '@type': 'Article',
      headline,
      description,
      mainEntityOfPage: canonical,
      image: { url: previewUrl.href, width: 1024, height: 1024 },
    });

    for (const slug of ['split-airport-taxi-cost', 'shared-airport-ride-checklist']) {
      const related = `${home === '/' ? '' : home}/blog/${slug}`;
      await expect(article.locator(`a[href="${related}"]`)).toBeVisible();
      expect((await request.get(related)).ok()).toBe(true);
    }
    const beta = article.locator(`a[href="${home}#beta"]`);
    await beta.focus();
    await expect(beta).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`${home}#beta$`));
    await expect(page.locator('#beta form')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
  });
}

test('all four airport transfer guide URLs appear in the sitemap and feed', async ({ request }) => {
  const [sitemap, rss] = await Promise.all([request.get('/sitemap.xml'), request.get('/rss.xml')]);
  expect(sitemap.ok()).toBe(true);
  expect(rss.ok()).toBe(true);
  const [sitemapXml, rssXml] = await Promise.all([sitemap.text(), rss.text()]);
  for (const locale of transferLocales) {
    const canonical = `https://cojauny.com${transferPath(locale)}`;
    expect(sitemapXml).toContain(`<loc>${canonical}</loc>`);
    expect(rssXml).toContain(`<link>${canonical}</link>`);
  }
});
