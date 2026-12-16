import type { Locator, Page } from '@playwright/test';
import { parseDollarCents } from '../utils/checkout-math.js';
import { BasePage } from './BasePage.js';

export type InventorySortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends BasePage {
  readonly sortSelect: Locator;
  readonly productCards: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly burgerMenuButton: Locator;
  readonly closeMenuButton: Locator;
  readonly logoutLink: Locator;
  readonly resetStateLink: Locator;

  constructor(page: Page) {
    super(page);
    this.sortSelect = page.getByTestId('product-sort-container').or(page.locator('.product_sort_container'));
    this.productCards = page.getByTestId('inventory-item').or(page.locator('.inventory_item'));
    this.cartLink = page.getByTestId('shopping-cart-link').or(page.locator('.shopping_cart_link'));
    this.cartBadge = page.getByTestId('shopping-cart-badge').or(page.locator('.shopping_cart_badge'));
    this.burgerMenuButton = page.getByRole('button', { name: 'Open Menu' }).or(page.locator('#react-burger-menu-btn'));
    this.closeMenuButton = page.getByRole('button', { name: 'Close Menu' }).or(page.locator('#react-burger-cross-btn'));
    this.logoutLink = page.getByTestId('logout-sidebar-link').or(page.locator('#logout_sidebar_link'));
    this.resetStateLink = page.getByTestId('reset-sidebar-link').or(page.locator('#reset_sidebar_link'));
  }

  async waitForLoaded(): Promise<void> {
    await this.page.waitForURL(/\/inventory\.html/);
    await this.productCards.first().waitFor({ state: 'visible' });
  }

  async sortBy(option: InventorySortOption): Promise<void> {
    await this.sortSelect.first().selectOption(option);
  }

  async getProductNames(): Promise<string[]> {
    return this.page.getByTestId('inventory-item-name').allInnerTexts();
  }

  async getProductPricesInCents(): Promise<number[]> {
    const raw = await this.page.getByTestId('inventory-item-price').allInnerTexts();
    return raw.map(parseDollarCents);
  }

  async getProductImageSources(): Promise<string[]> {
    return this.productCards.locator('img').evaluateAll((imgs) =>
      imgs.map((el) => (el as HTMLImageElement).getAttribute('src') || ''),
    );
  }

  cardForProduct(productName: string): Locator {
    return this.productCards.filter({
      has: this.page.getByTestId('inventory-item-name').filter({ hasText: productName }),
    });
  }

  async addProductToCart(productName: string): Promise<void> {
    const card = this.cardForProduct(productName).first();
    await card.getByRole('button', { name: /Add to cart/i }).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const card = this.cardForProduct(productName).first();
    await card.getByRole('button', { name: /Remove/i }).click();
  }

  async openProductDetails(productName: string): Promise<void> {
    await this.page.getByTestId('inventory-item-name').filter({ hasText: productName }).first().click();
    await this.page.waitForURL(/\/inventory-item\.html/);
    await this.page.getByTestId('back-to-products').waitFor({ state: 'visible' });
  }

  async getCartBadgeCount(): Promise<number> {
    if (!(await this.cartBadge.first().isVisible())) {
      return 0;
    }
    return Number((await this.cartBadge.first().innerText()).trim());
  }

  async openCart(): Promise<void> {
    await this.cartLink.first().click();
    await this.page.waitForURL(/\/cart\.html/);
    await this.page
      .getByTestId('checkout')
      .or(this.page.getByRole('button', { name: /Checkout/i }))
      .first()
      .waitFor({ state: 'visible' });
  }

  async openBurgerMenu(): Promise<void> {
    await this.burgerMenuButton.first().click();
    await this.logoutLink.first().waitFor({ state: 'visible' });
    await this.waitUntilInHorizontalViewport(this.logoutLink);
  }

  async closeBurgerMenu(): Promise<void> {
    if (await this.closeMenuButton.first().isVisible()) {
      await this.closeMenuButton.first().click();
    }
    await this.logoutLink.first().waitFor({ state: 'hidden' });
  }

  async resetAppState(): Promise<void> {
    await this.openBurgerMenu();
    await this.resetStateLink.first().click();
    await this.closeBurgerMenu();
  }

  async logout(): Promise<void> {
    await this.openBurgerMenu();
    await this.logoutLink.first().click();
    await this.page.waitForURL(/\/$/);
  }
}
