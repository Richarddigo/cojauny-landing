import { expect, test } from '@playwright/test';

import { allBlogPosts } from '../../src/content/blog/posts';
import { untranslatedBlogPaths } from '../../src/i18n/untranslatedBlogPaths';
import { defaultLocale, locales } from '../../src/locales/config';

const untranslated = allBlogPosts
  .filter(
    (post) =>
      !allBlogPosts.some(
        (other) => other.postId === post.postId && other.locale !== post.locale,
      ),
  )
  .map((post) => ({
    ...post,
    path: `${post.locale === defaultLocale ? '' : '/' + post.locale}/blog/${post.slug}`,
  }));

test('proxy exceptions match exactly the single-language articles', () => {
  expect([...untranslatedBlogPaths].sort()).toEqual(
    untranslated.map((post) => post.path).sort(),
  );
});

for (const { path, locale, title } of untranslated) {
  test(`${path} only serves its own language without changing preferences`, async ({
    page,
    context,
    baseURL,
  }) => {
    const origin = new URL(baseURL!).origin;
    await context.route('**/*', (route) =>
      new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
    );
    const preference = locale === 'de' ? 'fr' : 'de';
    await context.addCookies([{ name: 'NEXT_LOCALE', value: preference, url: origin }]);
    const response = await page.goto(`${path}?source=blog`);
    expect(response?.request().redirectedFrom()).toBeNull();
    expect(response?.status()).toBe(200);
    expect(response?.headers()['link'] ?? '').not.toContain('hreflang=');
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('h1')).toHaveText(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new RegExp(path + '$'),
    );
    // Localized footer links used to overwrite NEXT_LOCALE after hydration.
    await page.waitForLoadState('networkidle');
    expect(
      (await context.cookies(origin)).find((c) => c.name === 'NEXT_LOCALE')?.value,
    ).toBe(preference);
  });
}

for (const locale of locales) {
  test(`only translated articles negotiate a language (${locale})`, async ({
    request,
  }) => {
    for (const { path } of untranslated.filter((post) => post.locale === defaultLocale)) {
      const preferences: Record<string, string>[] = [
        { 'Accept-Language': locale },
        { Cookie: `NEXT_LOCALE=${locale}` },
      ];
      for (const headers of preferences) {
        const direct = await request.get(path, { headers, maxRedirects: 0 });
        expect(direct.status()).toBe(200);
        expect(direct.headers()['set-cookie'] ?? '').not.toContain('NEXT_LOCALE');
        expect(direct.headers()['link'] ?? '').not.toContain('hreflang=');
      }
    }

    const translated = '/blog/airport-transfer-options';
    const response = await request.get(translated, {
      headers: { Cookie: `NEXT_LOCALE=${locale}` },
    });
    expect(response.status()).toBe(200);
    expect(new URL(response.url()).pathname).toBe(
      locale === defaultLocale ? translated : `/${locale}${translated}`,
    );
    expect(response.headers()['link']).toContain('hreflang=');
  });
}
