import { expect, test } from '@playwright/test';

const localeHeadings = {
  en: 'Recover your referral statistics',
  es: 'Recupera tus estadísticas de referidos',
  de: 'Deine Empfehlungsstatistik wiederherstellen',
  fr: 'Récupérer vos statistiques de parrainage',
};

test('recovery renders four localized documents without analytics or horizontal overflow', async ({ page }) => {
  await page.context().route('**/*', route =>
    new URL(route.request().url()).hostname === 'localhost' ? route.continue() : route.abort(),
  );
  for (const [locale, heading] of Object.entries(localeHeadings)) {
    const response = await page.goto(`/referral-recovery/${locale}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(await page.locator('script[src*="google"], script[src*="insights"]').count()).toBe(0);
  }
  await page.goto('/es');
  await expect(page.getByRole('link', { name: localeHeadings.es })).toHaveAttribute('href', '/referral-recovery/es');
});

test('requests and redeems with the keyboard while keeping the code out of URLs', async ({ page }) => {
  await page.context().route('**/*', route =>
    new URL(route.request().url()).hostname === 'localhost' ? route.continue() : route.abort(),
  );
  const attempts: Array<{ action: string; email: string; code?: string }> = [];
  let redemptions = 0;
  let statsRequests = 0;
  await page.route('**/api/referral/recovery', async route => {
    const request = route.request();
    expect(request.method()).toBe('POST');
    expect(request.headers().origin).toBe(new URL(request.url()).origin);
    expect(new URL(request.url()).search).toBe('');
    const data = request.postDataJSON();
    attempts.push(data);
    if (data.action === 'redeem') redemptions++;
    const status = data.action === 'request' ? 202 : redemptions === 1 ? 400 : 200;
    await route.fulfill({ status, json: { success: status !== 400 } });
  });
  await page.route('**/api/referral/stats', async route => {
    statsRequests++;
    await route.fulfill({ json: { success: true, data: [{ referral_link: 'https://cojauny.com/?ref=SYNTHETIC', visits: 9, signups: 3 }] } });
  });

  await page.goto('/referral-recovery/es');
  const email = page.getByLabel('Correo electrónico');
  const code = page.getByLabel('Código de recuperación');
  await email.fill('synthetic@example.org');
  await page.getByRole('button', { name: 'Enviar un código de recuperación' }).click();
  await expect(page.getByRole('status')).toContainText('recibirás un código');
  expect(statsRequests).toBe(0);
  await code.fill('A123 B456 C789 D012');
  await code.press('Enter');
  await expect(page.getByRole('main').getByRole('alert')).toContainText('No se pudo usar el código');
  await expect(email).toHaveValue('synthetic@example.org');
  await code.fill('F123 B456 C789 D012');
  await code.press('Enter');
  await expect(page.locator('#referral-share-link')).toHaveValue('https://cojauny.com/?ref=SYNTHETIC');
  await expect(page).toHaveURL(/\/referral-recovery\/es$/);
  expect(attempts.map(({ action }) => action)).toEqual(['request', 'redeem', 'redeem']);
  expect(statsRequests).toBe(1);
});


test.describe('before JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('does not put the native form input into the URL or send it', async ({ page }) => {
    await page.goto('/referral-recovery/es');
    const requests: string[] = [];
    await page.route('**/*', route => {
      requests.push(route.request().url());
      return route.abort();
    });
    await page.getByLabel('Correo electrónico').fill('synthetic@example.org');
    await page.getByRole('button', { name: 'Enviar un código de recuperación' }).click();
    await expect(page).toHaveURL(/\/referral-recovery\/es$/);
    expect(requests).toEqual([]);
  });
});
