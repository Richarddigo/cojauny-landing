import { expect, test } from '@playwright/test';

for (const locale of ['es', 'en', 'fr', 'de']) {
  test(`beta events follow consent and report the current dimensions in ${locale}`, async ({ page, baseURL }) => {
    const events: unknown[][] = [];
    let submissions = 0;
    await page.exposeFunction('recordMetric', (...args: unknown[]) => { events.push(args); });
    await page.addInitScript(() => {
      Object.assign(window, { gtag: Reflect.get(window, 'recordMetric') });
    });
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== new URL(baseURL!).origin) return route.abort();
      if (url.pathname === '/api/beta-signups') {
        submissions++;
        if (submissions === 1) return route.fulfill({ status: 503, json: { success: false } });
        return route.fulfill({ json: { success: true, duplicate: submissions === 2 } });
      }
      if (url.pathname.startsWith('/api/')) return route.abort();
      return route.continue();
    });

    await page.goto('/' + locale);
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    expect(events.filter(([command]) => command === 'event')).toHaveLength(0);
    await dialog.getByRole('button').first().click();
    await expect(dialog).toBeHidden();

    const form = page.locator('.hero-capture form');
    const email = form.locator('#hero-beta-email');
    const submit = form.locator('button[type="submit"]');
    const beta = () => events.filter(([, name]) => String(name).startsWith('beta_signup'));
    const names = () => beta().map(([, name]) => name);
    const device = page.viewportSize()!.width < 768 ? 'mobile' : 'desktop';
    await email.fill('synthetic@example.test');
    await form.getByRole('checkbox').check();
    await submit.click();
    await expect(form.getByRole('status')).toBeVisible();
    await expect.poll(names).toEqual(['beta_signup_start', 'beta_signup_error']);
    await submit.click();
    await expect.poll(() => submissions).toBe(2);
    await expect(submit).toBeEnabled();
    await submit.click();
    await expect(email).toHaveValue('');
    await expect.poll(names).toEqual(['beta_signup_start', 'beta_signup_error', 'beta_signup']);
    for (const [, , data] of beta()) {
      expect(data).toMatchObject({ locale, device });
      expect(JSON.stringify(data)).not.toContain('synthetic');
    }

    await page.evaluate(() => window.dispatchEvent(new Event('cojauny:cookie-settings')));
    await dialog.getByRole('button').nth(1).click();
    await expect(dialog).toBeHidden();
    await email.fill('synthetic@example.test');
    await submit.click();
    await expect(email).toHaveValue('');
    expect(submissions).toBe(4);
    expect(names()).toEqual(['beta_signup_start', 'beta_signup_error', 'beta_signup']);
  });
}
