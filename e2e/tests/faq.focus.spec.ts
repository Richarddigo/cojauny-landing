import { writeFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test.use({ locale: 'en-US', contextOptions: { reducedMotion: 'reduce', serviceWorkers: 'block' } });

test('English mobile FAQ keeps keyboard focus through Enter and Space', async ({
  page, baseURL, isMobile,
}, testInfo) => {
  test.skip(!isMobile, 'Mobile keyboard regression');
  const origin = new URL(baseURL!).origin;
  await page.route('**/*', route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin || request.method() !== 'GET' || url.pathname.startsWith('/api/')) {
      return route.abort();
    }
    return route.continue();
  });

  await page.goto('/', { waitUntil: 'commit' });
  const faq = page.locator('#faq');
  const button = faq.getByRole('button', { name: 'What if my plans change?', exact: true });
  const answer = faq.getByText(/leave the Jaunt/);
  await expect(button).toBeVisible();

  // Keep only focus categories and disclosure state, never page text or form data.
  const trace = await button.evaluateHandle(target => {
    const events: Record<string, unknown>[] = [];
    const record = (event: string) => {
      const active = document.activeElement;
      const banner = document.querySelector('.guide-cookie-banner');
      events.push({
        ms: Math.round(performance.now()),
        event,
        focus: active === target ? 'target' : banner?.contains(active) ? 'cookies' :
          active?.closest('#faq') ? 'faq' : 'other',
        bannerOpen: banner?.getAttribute('aria-hidden') === 'false',
        expanded: target.getAttribute('aria-expanded'),
        connected: target.isConnected,
      });
    };
    document.addEventListener('focusin', () => record('focusin'), true);
    document.addEventListener('focusout', () => record('focusout'), true);
    document.addEventListener('keydown', e => {
      if (e.code === 'Enter' || e.code === 'Space') record(e.code);
    }, true);
    new MutationObserver(() => record('toggle')).observe(target, {
      attributes: true, attributeFilter: ['aria-expanded'],
    });
    record('visible');
    return events;
  });

  try {
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(answer).toBeHidden();
    // Navigate in document order without moving focus back after the disclosure opens.
    for (let i = 0; i < 80; i++) {
      await page.keyboard.press('Tab');
      if (await button.evaluate(el => el === document.activeElement)) break;
    }
    await expect(button).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(answer).toBeVisible();
    await expect(button).toBeFocused();
    await page.keyboard.press('Space');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(answer).toBeHidden();
    await expect(button).toBeFocused();
  } finally {
    const path = testInfo.outputPath('faq-keyboard-events.json');
    await writeFile(path, JSON.stringify(await trace.jsonValue(), null, 2));
    await testInfo.attach('faq-keyboard-events', { path, contentType: 'application/json' });
  }
});
