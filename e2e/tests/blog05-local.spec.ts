import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const captions = {
  en: 'Illustrative preview from the Cojauny demo.',
  es: 'Vista previa ilustrativa de la demo de Cojauny.',
  de: 'Illustrative Vorschau aus der Cojauny-Demo.',
  fr: 'Aperçu illustratif issu de la démo Cojauny.',
} as const;
const locales = Object.keys(captions) as (keyof typeof captions)[];
const domain = 'https://cojauny.com';
const articleSlug = 'cojauny-beta-access-guide';
const prefix = (locale: string) => locale === 'en' ? '' : `/${locale}`;

for (const locale of locales) {
  test(`${locale}: waitlist lifecycle, illustrative preview and localized resource links`, async ({ page, request }) => {
    const path = `${prefix(locale)}/blog/${articleSlug}`;
    const url = domain + path;
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    await page.getByRole('dialog').getByRole('button').nth(1).click();
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    const article = page.getByRole('article');
    await expect(article.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(article.getByRole('heading', { level: 2 })).toHaveCount(7);
    await expect(article.getByRole('listitem')).toHaveCount(4);
    await expect(article.getByText(captions[locale], { exact: true })).toBeVisible();
    const mockup = `/images/mockups/${locale}/mockup-flight-search.svg`;
    const preview = article.locator(`img[src="${mockup}"]`);
    await expect(preview).toBeVisible();
    await expect(preview).toHaveAttribute('alt', /\S/);
    await expect.poll(() => preview.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
    expect((await request.get(mockup)).headers()['content-type']).toContain('image/svg+xml');
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);

    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', url);
    for (const alternate of [...locales, 'x-default']) {
      await expect(page.locator(`link[rel=alternate][hreflang="${alternate}"]`)).toHaveAttribute(
        'href', `${domain}${prefix(alternate === 'x-default' ? 'en' : alternate)}/blog/${articleSlug}`
      );
    }
    const imagePath = '/assets/logo/mountain_black.png';
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', domain + imagePath);
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', /Cojauny/);
    expect((await request.get(imagePath)).headers()['content-type']).toContain('image/png');
    const headline = await article.getByRole('heading', { level: 1 }).innerText();
    expect(await page.title()).toContain(headline);
    const description = await page.locator('meta[name=description]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(JSON.parse(await page.locator(`#ld-article-${locale}-${articleSlug}`).innerText())).toMatchObject({
      '@type': 'Article', headline, mainEntityOfPage: url, description,
      image: { url: domain + imagePath, width: 1024, height: 1024 },
    });

    for (const route of ['/legal/privacy', '/account-deletion', '/support', '/blog/airport-transfer-options', '/blog/split-airport-taxi-cost']) {
      const localized = prefix(locale) + route;
      await expect(article.locator(`a[href="${localized}"]`).first()).toBeVisible();
      const response = await request.get(localized, { headers: { 'Accept-Language': locale } });
      expect(response.ok()).toBe(true);
      expect(await response.text()).toMatch(new RegExp(`<html[^>]*lang="${locale}"`));
    }
    const home = prefix(locale) || '/';
    for (const [hash, selector] of [['feedback', '#feedback form'], ['faq', '#faq button'], ['beta', '#beta form']]) {
      const link = article.locator(`a[href="${home}#${hash}"]`).last();
      await link.focus();
      await expect(link).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(new RegExp(`${home}#${hash}$`));
      await expect(page.locator(selector).first()).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      if (hash !== 'beta') await page.goto(path);
    }
  });
}

test('all five combined blog guides preserve unique feeds and sitemap entries', async ({ request, page }) => {
  const [sitemap, rss] = await Promise.all([request.get('/sitemap.xml'), request.get('/rss.xml')]);
  expect(sitemap.ok()).toBe(true);
  expect(rss.ok()).toBe(true);
  const sitemapXml = await sitemap.text();
  const xml = await rss.text();
  const items = await page.evaluate(source => {
    const doc = new DOMParser().parseFromString(source, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('Invalid RSS XML');
    return Array.from(doc.querySelectorAll('item'), item => ({
      link: item.querySelector('link')?.textContent,
      guid: item.querySelector('guid')?.textContent,
      description: item.querySelector('description')?.textContent,
    }));
  }, xml);
  expect(items).toHaveLength(72);
  expect(new Set(items.map(item => item.link)).size).toBe(items.length);
  expect(new Set(items.map(item => item.guid)).size).toBe(items.length);
  for (const locale of locales) {
    for (const slug of [articleSlug, 'airport-transfer-options', 'split-airport-taxi-cost', 'shared-airport-ride-checklist', 'late-arrival-airport-transfer-plan']) {
      const path = `${prefix(locale)}/blog/${slug}`;
      const canonical = domain + path;
      const selected = items.filter(item => item.link === canonical && item.guid === canonical);
      expect(selected).toHaveLength(1);
      expect(sitemapXml.split(`<loc>${canonical}</loc>`)).toHaveLength(2);
      const response = await request.get(path);
      expect(response.ok()).toBe(true);
      const html = await response.text();
      const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
      expect(selected[0].description?.replace(/'/g, '&#x27;')).toBe(description);
    }
  }
});
