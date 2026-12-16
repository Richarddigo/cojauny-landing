import { writeFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test.use({ locale: 'en-US', contextOptions: { reducedMotion: 'reduce', serviceWorkers: 'block' } });

for (const entry of ['direct', 'Tab'] as const) {
  test(`English mobile FAQ keeps keyboard focus through Enter and Space (${entry})`, async ({
    page,
    baseURL,
    isMobile,
  }, testInfo) => {
    test.skip(!isMobile, 'Mobile keyboard regression');
    const origin = new URL(baseURL!).origin;
    await page.route('**/*', (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.origin !== origin || request.method() !== 'GET' || url.pathname.startsWith('/api/')) {
        return route.abort();
      }
      return route.continue();
    });

    await page.goto('/', { waitUntil: 'commit' });
    const faq = page.locator('#faq');
    const question = 'What if my plans change?';
    const button = faq.getByRole('button', { name: question, exact: true });
    const answer = faq.getByText(/leave the Jaunt/);
    if (entry === 'direct') {
      // Check each animation frame instead of waiting for network or hydration signals.
      await page.waitForFunction(
        (name) =>
          Array.from(document.querySelectorAll('#faq button')).some(
            (el) =>
              el.textContent?.trim() === name &&
              el.getClientRects().length > 0 &&
              getComputedStyle(el).visibility === 'visible',
          ),
        question,
        { polling: 'raf' },
      );
    } else {
      await expect(button).toBeVisible();
    }

    // Keep only timing, focus categories and UI state, never page text or form data.
    const trace = await button.evaluateHandle((target) => {
      const events: Record<string, unknown>[] = [];
      const banner = document.querySelector('.guide-cookie-banner');
      const record = (event: string) => {
        const active = document.activeElement;
        events.push({
          ms: Math.round(performance.now()),
          event,
          ready: document.readyState,
          focus:
            active === target
              ? 'target'
              : banner?.contains(active)
                ? 'cookies'
                : active?.closest('#faq')
                  ? 'faq'
                  : 'other',
          // On a fresh visit, CookieBanner opens after its own hydration.
          bannerOpen: banner?.getAttribute('aria-hidden') === 'false',
          expanded: target.getAttribute('aria-expanded'),
          connected: target.isConnected,
        });
      };
      document.addEventListener('focusin', () => record('focusin'), true);
      document.addEventListener('focusout', () => record('focusout'), true);
      for (const phase of ['keydown', 'keyup'] as const) {
        document.addEventListener(
          phase,
          (e) => {
            if (e.code === 'Enter' || e.code === 'Space') {
              record(`${phase}:${e.code}`);
            }
          },
          true,
        );
      }
      if (banner) {
        new MutationObserver(() => record('banner')).observe(banner, {
          attributes: true,
          attributeFilter: ['aria-hidden'],
        });
      }
      new MutationObserver(() => record('toggle')).observe(target, {
        attributes: true,
        attributeFilter: ['aria-expanded'],
      });
      record('visible');
      return { events, record };
    });

    try {
      if (entry === 'direct') {
        // Simulate direct navigation as soon as the button appears. Never refocus after Enter.
        await button.focus();
      } else {
        await expect(button).toHaveAttribute('aria-expanded', 'false');
        await expect(answer).toBeHidden();
        for (let i = 0; i < 80; i++) {
          await page.keyboard.press('Tab');
          if (await button.evaluate((el) => el === document.activeElement)) break;
        }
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
      const events = await trace.evaluate((state) => {
        state.record('end');
        return state.events;
      });
      await writeFile(path, JSON.stringify(events, null, 2));
      await testInfo.attach('faq-keyboard-events', { path, contentType: 'application/json' });
    }
  });
}
