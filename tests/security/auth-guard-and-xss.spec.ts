import { XSS_AND_INJECTION_VECTORS } from '../../src/utils/test-data-factory.js';
import { expect, test } from '../fixtures/app.fixture.js';

test.describe('Route authorization guard and input XSS resilience', () => {
  test('unauthenticated access to protected routes redirects to login with error banner', async ({
    page,
    loginPage,
  }) => {
    const protectedRoutes = [
      '/inventory.html',
      '/cart.html',
      '/checkout-step-one.html',
      '/checkout-step-two.html',
      '/checkout-complete.html',
    ];

    for (const route of protectedRoutes) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(/\/$/);
      expect(await loginPage.getErrorMessage()).toMatch(/You can only access/i);
    }
  });

  test('logged-out session cannot replay protected routes via direct navigation', async ({
    page,
    loginPage,
    authenticatedInventory,
  }) => {
    await authenticatedInventory.logout();
    await page.goto('/inventory.html', { waitUntil: 'domcontentloaded' });

    await expect(page).toHaveURL(/\/$/);
    expect(await loginPage.getErrorMessage()).toMatch(/You can only access/i);
  });

  test('XSS and SQLi strings in checkout inputs render safely without script execution', async ({
    page,
    authenticatedInventory,
    cartPage,
    checkoutPage,
  }) => {
    let dialogTriggered = false;
    const pageErrors: string[] = [];
    page.on('dialog', async (dialog) => {
      dialogTriggered = true;
      await dialog.dismiss();
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await authenticatedInventory.addProductToCart('Sauce Labs Fleece Jacket');
    await authenticatedInventory.openCart();
    await cartPage.proceedToCheckout();

    const vector = XSS_AND_INJECTION_VECTORS[0];
    await checkoutPage.fillCustomerInfo(vector, XSS_AND_INJECTION_VECTORS[1], '12345');
    await checkoutPage.continue();
    await checkoutPage.finishOrder();

    expect(dialogTriggered).toBe(false);
    expect(pageErrors).toEqual([]);
  });
});
