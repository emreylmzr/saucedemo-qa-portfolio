import { getSauceConfig } from '../../src/config/env.js';
import { getPersona } from '../../src/config/personas.js';
import {
  attachNetworkGuard,
  auditPageLayout,
  stubThirdPartyTelemetry,
} from '../../src/utils/network-guard.js';
import { expect, test } from '../fixtures/app.fixture.js';

test.describe('Smoke & authentication lifecycle', () => {
  test('standard user logs in cleanly with zero console, HTTP, or image errors', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    const config = getSauceConfig();
    await stubThirdPartyTelemetry(page);
    const guard = attachNetworkGuard(page, 2500);

    await loginPage.goto();
    await loginPage.login(getPersona('standard').username, config.password);
    await inventoryPage.waitForLoaded();

    const names = await inventoryPage.getProductNames();
    expect(names).toHaveLength(6);

    const layout = await auditPageLayout(page);
    expect(layout.hasHorizontalOverflow).toBe(false);
    expect(layout.brokenImages).toEqual([]);
    expect(guard.consoleErrors).toEqual([]);
    expect(guard.pageErrors).toEqual([]);
    expect(guard.httpErrors).toEqual([]);
  });

  test('locked-out user receives a controlled rejection banner', async ({ page, loginPage }) => {
    const config = getSauceConfig();
    await loginPage.goto();
    await loginPage.login(getPersona('locked').username, config.password);

    const message = await loginPage.getErrorMessage();
    expect(message).toMatch(/sorry, this user has been locked out/i);
    await expect(page).toHaveURL(/\/$/);
  });

  test('empty and invalid login inputs show validation feedback', async ({ loginPage }) => {
    await loginPage.goto();

    await loginPage.loginButton.click();
    expect(await loginPage.getErrorMessage()).toMatch(/Username is required/i);

    await loginPage.login('non_existent_user', 'wrong_pass');
    expect(await loginPage.getErrorMessage()).toMatch(/Username and password do not match/i);
  });

  test('logout clears the session cookie and returns to the login screen', async ({
    page,
    authenticatedInventory,
  }) => {
    await authenticatedInventory.logout();

    const cookies = await page.context().cookies();
    const sessionCookie = cookies.find((c) => c.name === 'session-username');
    expect(sessionCookie).toBeUndefined();
  });
});
