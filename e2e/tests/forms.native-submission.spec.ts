import { expect, test } from '@playwright/test';

const forms = [
  { selector: 'form:has(#hero-beta-email)', name: 'hero beta' },
  { selector: 'form[aria-describedby="beta-form-help"]', name: 'full beta' },
  { selector: 'form[aria-describedby="feedback-help"]', name: 'feedback' },
];

test('native submissions do not send data before the forms hydrate', async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const submissionRequests: string[] = [];
  let blockedScripts = 0;
  let firstNavigation = true;

  await page.route('**/*', async (route) => {
    const request = route.request();
    const url = new URL(request.url());

    if (request.isNavigationRequest() && request.frame() === page.mainFrame()) {
      if (firstNavigation && url.origin === origin && url.pathname === '/es' && !url.search) {
        firstNavigation = false;
        return route.continue();
      }
      submissionRequests.push(request.method());
      return route.abort();
    }
    if (url.pathname.startsWith('/api/')) {
      submissionRequests.push(request.method());
      return route.abort();
    }
    if (url.origin !== origin || request.method() !== 'GET') return route.abort();
    if (request.resourceType() === 'script') {
      blockedScripts++;
      return route.abort();
    }
    return route.continue();
  });

  await page.goto('/es', { waitUntil: 'domcontentloaded' });
  await expect.poll(() => blockedScripts).toBeGreaterThan(0);

  for (const { selector, name } of forms) {
    await test.step(name, async () => {
      const form = page.locator(selector);
      await expect(form.locator('input[name="email"]')).toBeVisible();
      const isValid = await form.evaluate((element: HTMLFormElement) => {
        const values = {
          email: 'synthetic@example.org',
          fullName: 'Synthetic Tester',
          name: 'Synthetic Tester',
          message: 'A synthetic feedback message for the local browser test.',
        };
        for (const [fieldName, value] of Object.entries(values)) {
          const field = element.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${fieldName}"]`);
          if (field) field.value = value;
        }
        for (const checkbox of element.querySelectorAll<HTMLInputElement>('input[type="checkbox"][required]')) {
          checkbox.checked = true;
        }
        return element.checkValidity();
      });
      expect(isValid).toBe(true);

      await form.locator('button[type="submit"]').evaluate((button: HTMLButtonElement) => button.click());
      await form.locator('input[name="email"]').focus();
      await page.keyboard.press('Enter');
      await form.evaluate((element: HTMLFormElement) => element.requestSubmit());

      await expect(page).toHaveURL(new URL('/es', origin).href);
      expect(submissionRequests).toEqual([]);
    });
  }
});

test('hydrated forms still validate and send one intercepted POST each', async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const posts: string[] = [];
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (event) => {
      if (event.blockedURI === 'eval' && event.sourceFile?.startsWith(location.origin + '/_next/static/')) {
        document.documentElement.dataset.formEvalViolation = event.sourceFile;
      }
    });
  });

  await page.route('**/*', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin) return route.abort();
    if (request.method() === 'GET') return route.continue();
    if (request.method() === 'POST' && ['/api/beta-signups', '/api/feedback'].includes(url.pathname)) {
      posts.push(url.pathname);
      return route.fulfill({ json: { success: true } });
    }
    return route.abort();
  });

  const response = await page.goto('/es', { waitUntil: 'domcontentloaded' });
  const headers = response?.headers() ?? {};
  const policy = headers['content-security-policy'] ?? headers['content-security-policy-report-only'];
  expect(policy).toContain('script-src');
  expect(policy).not.toContain("'unsafe-eval'");
  await page.getByRole('dialog').getByRole('button').nth(1).click();

  for (const [index, { selector, name }] of forms.entries()) {
    await test.step(name, async () => {
      const form = page.locator(selector);
      const email = form.locator('input[name="email"]');
      await expect(email).toHaveAccessibleName(/.+/);
      const submit = form.locator('button[type="submit"]');
      await submit.click();
      expect(posts).toHaveLength(index);

      for (const [fieldName, value] of Object.entries({
        fullName: 'Synthetic Tester',
        name: 'Synthetic Tester',
        message: 'A synthetic feedback message for the local browser test.',
      })) {
        const field = form.locator(`[name="${fieldName}"]`);
        if (await field.count()) await field.fill(value);
      }
      await email.fill('synthetic@example.org');
      for (const checkbox of await form.locator('input[type="checkbox"][required]').all()) {
        await checkbox.check();
      }
      await submit.click();
      await expect(email).toHaveValue('');
      expect(posts).toHaveLength(index + 1);
      await expect(page).toHaveURL(new URL('/es', origin).href);
    });
  }

  expect(posts).toEqual(['/api/beta-signups', '/api/beta-signups', '/api/feedback']);
  expect(await page.locator('html').getAttribute('data-form-eval-violation')).toBeNull();
});
