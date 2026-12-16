import AxeBuilder from '@axe-core/playwright';
import { getSauceConfig } from '../../src/config/env.js';
import { getPersona } from '../../src/config/personas.js';
import { auditPageLayout, requirePresent } from '../../src/utils/network-guard.js';
import { expect, test } from '../fixtures/app.fixture.js';

type AxePage = ConstructorParameters<typeof AxeBuilder>[0]['page'];

test.describe('Accessibility (WCAG 2.1 AA) and responsive geometry', () => {
  test('critical views maintain zero WCAG critical violations and clean responsive layout', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    authenticatedInventory,
  }) => {
    // Check authenticated catalog, cart, and checkout routes first, then verify login on sign-out.
    const views = [
      {
        name: 'inventory',
        visit: async () => authenticatedInventory.waitForLoaded(),
      },
      {
        name: 'cart',
        visit: async () => authenticatedInventory.openCart(),
      },
      {
        name: 'checkout-step-one',
        visit: async () => cartPage.proceedToCheckout(),
      },
    ];

    for (const view of views) {
      await view.visit();
      const layout = await auditPageLayout(page);
      expect(layout.hasHorizontalOverflow, `${view.name} overflowed horizontally`).toBe(false);
      expect(layout.brokenImages, `${view.name} has broken images`).toEqual([]);

      const axeResults = await new AxeBuilder({ page: page as unknown as AxePage })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze();
      const critical = axeResults.violations.filter((v) => v.impact === 'critical');
      expect(critical, `${view.name} critical WCAG violations`).toEqual([]);
    }

    // Also audit unauthenticated login screen independently
    await inventoryPage.logout();
    await loginPage.loginButton.waitFor({ state: 'visible' });
    const loginLayout = await auditPageLayout(page);
    expect(loginLayout.hasHorizontalOverflow).toBe(false);

    const loginAxe = await new AxeBuilder({ page: page as unknown as AxePage })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(loginAxe.violations.filter((v) => v.impact === 'critical')).toEqual([]);
  });

  test('keyboard navigation traverses login controls cleanly via Tab and Enter', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    const config = getSauceConfig();
    await loginPage.goto();

    await loginPage.usernameInput.first().focus();
    await page.keyboard.type(getPersona('standard').username);
    await page.keyboard.press('Tab');

    const focusedId = await page.evaluate(() => document.activeElement?.getAttribute('data-test'));
    expect(focusedId).toBe('password');

    await page.keyboard.type(config.password);
    await page.keyboard.press('Enter');
    await inventoryPage.waitForLoaded();
    await expect(page).toHaveURL(/\/inventory\.html/);
  });

  test('hamburger drawer opens and closes within viewport bounds', async ({
    page,
    authenticatedInventory,
  }) => {
    await authenticatedInventory.openBurgerMenu();

    const drawerBox = requirePresent(
      await authenticatedInventory.logoutLink.first().boundingBox(),
      'burger drawer logout link box',
    );
    const viewport = requirePresent(page.viewportSize(), 'page viewport');
    expect(drawerBox.x).toBeGreaterThanOrEqual(0);
    expect(drawerBox.x + drawerBox.width).toBeLessThanOrEqual(viewport.width);

    await authenticatedInventory.closeBurgerMenu();
    await expect(authenticatedInventory.logoutLink.first()).toBeHidden();
  });
});
