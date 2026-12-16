import { getSauceConfig } from '../../src/config/env.js';
import { getPersona } from '../../src/config/personas.js';
import { requirePresent } from '../../src/utils/network-guard.js';
import { expect, test } from '../fixtures/app.fixture.js';

/**
 * SauceDemo ships dedicated persona accounts containing intentional product defects.
 * Using test.fail() lets CI stay green while proving these assertions actively catch
 * each regression, and immediately alerts us if a build changes behavior.
 */
test.describe('Known defect regression suite across SauceDemo personas', () => {
  test('BUG-SD-001: problem_user renders distinct product thumbnails across all 6 items', async ({
    loginPage,
    inventoryPage,
  }) => {
    test.fail(true, 'BUG-SD-001: problem_user repeats sl-404 image across every catalog card');
    const config = getSauceConfig();

    await loginPage.goto();
    await loginPage.login(getPersona('problem').username, config.password);
    await inventoryPage.waitForLoaded();

    const imageSrcs = await inventoryPage.getProductImageSources();
    expect(new Set(imageSrcs).size).toBe(6);
  });

  test('BUG-SD-002: problem_user allows removing an item once added on the inventory grid', async ({
    loginPage,
    inventoryPage,
  }) => {
    test.fail(true, 'BUG-SD-002: Remove button is unresponsive for problem_user on inventory grid');
    const config = getSauceConfig();

    await loginPage.goto();
    await loginPage.login(getPersona('problem').username, config.password);
    await inventoryPage.waitForLoaded();

    const product = 'Sauce Labs Backpack';
    await inventoryPage.addProductToCart(product);
    expect(await inventoryPage.getCartBadgeCount()).toBe(1);

    await inventoryPage.removeProductFromCart(product);
    expect(await inventoryPage.getCartBadgeCount()).toBe(0);
  });

  test('BUG-SD-003: performance_glitch_user completes login within a 2.5s UX budget', async ({
    loginPage,
    inventoryPage,
  }) => {
    test.fail(true, 'BUG-SD-003: performance_glitch_user introduces an artificial ~5s login stall');
    const config = getSauceConfig();

    await loginPage.goto();
    const start = Date.now();
    await loginPage.login(getPersona('performance').username, config.password);
    await inventoryPage.waitForLoaded();

    expect(Date.now() - start).toBeLessThan(2500);
  });

  test('BUG-SD-004: error_user completes checkout without dropping Last Name input', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    test.fail(true, 'BUG-SD-004: error_user blocks Last Name state updates on Checkout Step 1');
    const config = getSauceConfig();

    await loginPage.goto();
    await loginPage.login(getPersona('error').username, config.password);
    await inventoryPage.waitForLoaded();

    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInfo('Ada', 'Lovelace', '10001');
    await expect(checkoutPage.lastNameInput).toHaveValue('Lovelace');
  });

  test('BUG-SD-005: visual_user keeps header cart icon aligned within top navigation row', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    test.fail(true, 'BUG-SD-005: visual_user offsets the cart icon downward and left via .visual_failure');
    const config = getSauceConfig();

    await loginPage.goto();
    await loginPage.login(getPersona('visual').username, config.password);
    await inventoryPage.waitForLoaded();

    const cartBox = requirePresent(
      await inventoryPage.cartLink.first().boundingBox(),
      'header cart link bounding box',
    );
    const viewport = requirePresent(page.viewportSize(), 'page viewport');
    expect(cartBox.y).toBeLessThan(20);
    expect(cartBox.x).toBeGreaterThan(viewport.width - 100);
  });
});
