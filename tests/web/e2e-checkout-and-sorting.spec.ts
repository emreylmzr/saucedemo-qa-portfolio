import { calculateOrderTotals } from '../../src/utils/checkout-math.js';
import { BOUNDARY_STRINGS, buildSyntheticCustomer } from '../../src/utils/test-data-factory.js';
import { expect, test } from '../fixtures/app.fixture.js';

test.describe('Catalog sorting, cart state sync, and E2E checkout', () => {
  test('catalog supports all four sort orders deterministically', async ({ authenticatedInventory }) => {
    await authenticatedInventory.sortBy('az');
    const ascNames = await authenticatedInventory.getProductNames();
    expect(ascNames).toEqual([...ascNames].sort((a, b) => a.localeCompare(b)));

    await authenticatedInventory.sortBy('za');
    const descNames = await authenticatedInventory.getProductNames();
    expect(descNames).toEqual([...descNames].sort((a, b) => b.localeCompare(a)));

    await authenticatedInventory.sortBy('lohi');
    const lowHigh = await authenticatedInventory.getProductPricesInCents();
    expect(lowHigh).toEqual([...lowHigh].sort((a, b) => a - b));

    await authenticatedInventory.sortBy('hilo');
    const highLow = await authenticatedInventory.getProductPricesInCents();
    expect(highLow).toEqual([...highLow].sort((a, b) => b - a));
  });

  test('completes two-item checkout and matches integer-cent subtotal, tax, and total', async ({
    authenticatedInventory,
    cartPage,
    checkoutPage,
  }) => {
    const itemsToBuy = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

    for (const item of itemsToBuy) {
      await authenticatedInventory.addProductToCart(item);
    }
    expect(await authenticatedInventory.getCartBadgeCount()).toBe(2);

    await authenticatedInventory.openCart();
    expect(await cartPage.getItemNames()).toEqual(itemsToBuy);

    const cartPrices = await cartPage.getItemPricesInCents();
    const expectedTotals = calculateOrderTotals(cartPrices);

    await cartPage.proceedToCheckout();
    const customer = buildSyntheticCustomer();
    await checkoutPage.fillCustomerInfo(customer.firstName, customer.lastName, customer.postalCode);
    await checkoutPage.continue();

    const actualSummary = await checkoutPage.getSummaryAmounts();
    expect(actualSummary).toEqual(expectedTotals);

    await checkoutPage.finishOrder();
    await expect(checkoutPage.completeHeader).toHaveText(/Thank you for your order/i);

    await checkoutPage.backHome();
    expect(await authenticatedInventory.getCartBadgeCount()).toBe(0);
  });

  test('cart item removal and app-state reset keep badge and buttons in sync', async ({
    authenticatedInventory,
    cartPage,
  }) => {
    const item = 'Sauce Labs Bolt T-Shirt';
    await authenticatedInventory.addProductToCart(item);
    expect(await authenticatedInventory.getCartBadgeCount()).toBe(1);

    await authenticatedInventory.openCart();
    await cartPage.removeItem(item);
    expect(await cartPage.getItemNames()).toEqual([]);

    await cartPage.continueShopping();
    expect(await authenticatedInventory.getCartBadgeCount()).toBe(0);
    await expect(
      authenticatedInventory.cardForProduct(item).getByRole('button', { name: /Add to cart/i }),
    ).toBeVisible();

    await authenticatedInventory.addProductToCart(item);
    expect(await authenticatedInventory.getCartBadgeCount()).toBe(1);
    await authenticatedInventory.resetAppState();
    expect(await authenticatedInventory.getCartBadgeCount()).toBe(0);
  });

  test('checkout step one enforces required customer fields on empty and missing inputs', async ({
    authenticatedInventory,
    cartPage,
    checkoutPage,
  }) => {
    await authenticatedInventory.addProductToCart('Sauce Labs Onesie');
    await authenticatedInventory.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.continue();
    expect(await checkoutPage.getErrorMessage()).toMatch(/First Name is required/i);

    await checkoutPage.fillCustomerInfo(BOUNDARY_STRINGS.singleChar, '', '');
    await checkoutPage.continue();
    expect(await checkoutPage.getErrorMessage()).toMatch(/Last Name is required/i);

    await checkoutPage.fillCustomerInfo(BOUNDARY_STRINGS.unicodeName, 'QA', '');
    await checkoutPage.continue();
    expect(await checkoutPage.getErrorMessage()).toMatch(/Postal Code is required/i);
  });

  test('product detail view renders price, supports adding to cart, and returns cleanly', async ({
    page,
    authenticatedInventory,
  }) => {
    const product = 'Sauce Labs Backpack';
    await authenticatedInventory.openProductDetails(product);

    await expect(page).toHaveURL(/\/inventory-item\.html\?id=/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText(product);
    await expect(page.getByTestId('inventory-item-price')).toHaveText('$29.99');

    await page.getByTestId('add-to-cart').or(page.getByRole('button', { name: /Add to cart/i })).click();
    expect(await authenticatedInventory.getCartBadgeCount()).toBe(1);

    await page.getByTestId('back-to-products').click();
    await authenticatedInventory.waitForLoaded();
    expect(await authenticatedInventory.getCartBadgeCount()).toBe(1);
  });
});
