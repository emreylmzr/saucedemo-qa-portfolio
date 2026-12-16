import { expect, test } from '../fixtures/app.fixture.js';

test.describe('Core Web Vitals, heap stability, and chaos resilience', () => {
  test('inventory page satisfies TTFB, LCP, and CLS performance budgets', async ({
    page,
    authenticatedInventory,
  }) => {
    await authenticatedInventory.waitForLoaded();

    const metrics = await page.evaluate(async () => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const ttfbMs = Math.round(nav.responseStart - nav.requestStart);

      const lcpMs = await new Promise<number>((resolve) => {
        let value = 0;
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const last = entries[entries.length - 1];
          if (last) value = Math.round(last.startTime);
        });
        observer.observe({ type: 'largest-contentful-paint', buffered: true });
        setTimeout(() => {
          observer.disconnect();
          resolve(value || Math.round(nav.domContentLoadedEventEnd));
        }, 400);
      });

      const cls = await new Promise<number>((resolve) => {
        let total = 0;
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as Array<PerformanceEntry & { hadRecentInput?: boolean; value?: number }>) {
            if (!entry.hadRecentInput) total += entry.value || 0;
          }
        });
        observer.observe({ type: 'layout-shift', buffered: true });
        setTimeout(() => {
          observer.disconnect();
          resolve(Number(total.toFixed(4)));
        }, 300);
      });

      return { ttfbMs, lcpMs, cls };
    });

    expect(metrics.ttfbMs).toBeLessThan(1500);
    expect(metrics.lcpMs).toBeLessThan(2500);
    expect(metrics.cls).toBeLessThan(0.1);
  });

  test('repeated catalog-to-cart navigation does not leak JS heap memory', async ({
    page,
    authenticatedInventory,
    cartPage,
    browserName,
  }) => {
    expect(browserName).toBe('chromium');

    const cdp = await page.context().newCDPSession(page);
    await cdp.send('HeapProfiler.enable');
    await cdp.send('HeapProfiler.collectGarbage');
    const before = await page.evaluate(
      () => (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory?.usedJSHeapSize || 0,
    );

    for (let i = 0; i < 4; i++) {
      await authenticatedInventory.openCart();
      await cartPage.continueShopping();
      await authenticatedInventory.waitForLoaded();
    }

    await cdp.send('HeapProfiler.collectGarbage');
    const after = await page.evaluate(
      () => (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory?.usedJSHeapSize || 0,
    );

    const deltaMb = (after - before) / (1024 * 1024);
    expect(deltaMb).toBeLessThan(15);
  });

  test('chaos: blocked product image CDN still allows full checkout completion', async ({
    page,
    authenticatedInventory,
    cartPage,
    checkoutPage,
  }) => {
    const uncaught: string[] = [];
    page.on('pageerror', (err) => uncaught.push(err.message));

    await page.route('**/*.jpg', (route) => route.abort('failed'));
    await page.reload({ waitUntil: 'domcontentloaded' });

    await authenticatedInventory.addProductToCart('Sauce Labs Backpack');
    await authenticatedInventory.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo('Chaos', 'Test', '90210');
    await checkoutPage.continue();
    await checkoutPage.finishOrder();

    await expect(checkoutPage.completeHeader).toBeVisible();
    expect(uncaught).toEqual([]);
  });
});
