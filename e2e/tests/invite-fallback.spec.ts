import { expect, test } from '@playwright/test';

for (const path of ['/invite', '/invite/legacy']) {
  test(`${path} preserves the original invitation while showing access instructions`, async ({ page }) => {
    await page.setExtraHTTPHeaders({ 'Accept-Language': 'es' });
    const url = `${path}?code=QAEXAMPLE42`;
    const response = await page.goto(url);
    const location = new URL(page.url());

    expect(response?.status()).toBe(200);
    expect(response?.request().redirectedFrom()).toBeNull();
    expect(location.pathname + location.search).toBe(url);
    expect(response?.headers()['cache-control']).toBe('no-store');
    expect(response?.headers()['referrer-policy']).toBe('no-referrer');
    expect(response?.headers()['x-robots-tag']).toBe('noindex, nofollow');
    expect(response?.headers()['content-security-policy']).toContain("default-src 'none'");
    expect(response?.headers()['set-cookie']).toBeUndefined();
    await expect(page.getByRole('heading', { name: 'Cojauny invitation' })).toBeVisible();
    await expect(page.getByText('QAEXAMPLE42')).toHaveCount(0);
    await expect(page.getByRole('link')).toHaveCount(1);
    await expect(page.getByRole('link', { name: 'Contact Cojauny support about access' }))
      .toHaveAttribute('href', '/support');
  });
}

test('duplicate and invalid invitation codes never become page content', async ({ request }) => {
  const withoutCode = await request.get('/invite', { maxRedirects: 0 });
  const invalid = await request.get('/invite?code=QAEXAMPLE42&code=%3Cimg%3E', { maxRedirects: 0 });

  expect(withoutCode.status()).toBe(200);
  expect(invalid.status()).toBe(200);
  expect(await invalid.text()).toBe(await withoutCode.text());
});

test('support retains its ordinary referrer policy', async ({ request }) => {
  const support = await request.get('/support', {
    headers: { 'Accept-Language': 'en' },
    maxRedirects: 0,
  });

  expect(support.status()).toBe(200);
  expect(support.headers()['referrer-policy']).toBe('strict-origin-when-cross-origin');
});
