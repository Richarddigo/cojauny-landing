import { test, expect } from '@playwright/test';

test('English root and explicit locale resolve without a redirect loop', async ({
  page,
}) => {
  await page.setExtraHTTPHeaders({ 'Accept-Language': 'en' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.goto('/en');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
});

for (const locale of ['es', 'de', 'fr']) {
  test(`${locale} renders the landing and an accessible email field`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('#hero-beta-email')).toHaveAccessibleName(/.+/);
  });
}

test('the app preview can be selected and released with the keyboard', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/es');
  await page.getByRole('dialog').getByRole('button').nth(1).click();
  const card = page.locator('#demo [role="button"]').first();
  await card.scrollIntoViewIfNeeded();
  await card.focus();
  await page.keyboard.press('Enter');
  await expect(card).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Space');
  await expect(card).toHaveAttribute('aria-pressed', 'false');
});

const productCopy = {
  en: { path: '/', jaunt: /arrival airport with passengers on your flight/, local: /home airport code listed in a traveller’s profile/ },
  es: { path: '/es', jaunt: /aeropuerto de llegada con pasajeros de tu mismo vuelo/, local: /código del aeropuerto habitual declarado en el perfil/ },
  de: { path: '/de', jaunt: /Transfer vom Zielflughafen mit anderen Reisenden auf deinem Flug/, local: /im Profil angegebene Code des Heimatflughafens/ },
  fr: { path: '/fr', jaunt: /aéroport d’arrivée avec des passagers de votre vol/, local: /code de l’aéroport habituel renseigné dans le profil/ },
};

for (const [locale, { path, jaunt, local }] of Object.entries(productCopy)) {
  test(`${locale} explains Jaunts and the Local badge while retaining beta access`, async ({ page }) => {
    await page.setExtraHTTPHeaders({ 'Accept-Language': locale });
    await page.goto(path);

    const flightStep = page.locator('#how-it-works ol li').nth(1);
    await expect(flightStep).toContainText('Jaunt');
    await expect(flightStep).toContainText(jaunt);
    await expect(page.locator('#features').getByText(local)).toBeVisible();
    await expect(page.locator('#demo').getByRole('heading', { name: /Jaunts/ })).toBeVisible();
    await expect(page.locator('#hero-beta-email')).toHaveAccessibleName(/.+/);
  });
}
