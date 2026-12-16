import { test as base } from '@playwright/test';
import { getSauceConfig } from '../../src/config/env.js';
import { CartPage } from '../../src/pages/CartPage.js';
import { CheckoutPage } from '../../src/pages/CheckoutPage.js';
import { InventoryPage } from '../../src/pages/InventoryPage.js';
import { LoginPage } from '../../src/pages/LoginPage.js';

interface AppFixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  authenticatedInventory: InventoryPage;
}

export const test = base.extend<AppFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  authenticatedInventory: async ({ page }, use) => {
    const config = getSauceConfig();
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(config.usernames.standard, config.password);
    await inventoryPage.waitForLoaded();
    await use(inventoryPage);
  },
});

export { expect } from '@playwright/test';
