import type { Locator, Page } from '@playwright/test';
import { parseDollarCents } from '../utils/checkout-math.js';
import { BasePage } from './BasePage.js';

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.getByTestId('inventory-item').or(page.locator('.cart_item'));
    this.continueShoppingButton = page
      .getByTestId('continue-shopping')
      .or(page.getByRole('button', { name: /Continue Shopping/i }));
    this.checkoutButton = page.getByTestId('checkout').or(page.getByRole('button', { name: /Checkout/i }));
  }

  async getItemNames(): Promise<string[]> {
    return this.cartItems.getByTestId('inventory-item-name').allInnerTexts();
  }

  async getItemPricesInCents(): Promise<number[]> {
    const labels = await this.cartItems.getByTestId('inventory-item-price').allInnerTexts();
    return labels.map(parseDollarCents);
  }

  async removeItem(productName: string): Promise<void> {
    const item = this.cartItems
      .filter({ has: this.page.getByTestId('inventory-item-name').filter({ hasText: productName }) })
      .first();
    await item.getByRole('button', { name: /Remove/i }).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.first().click();
    await this.page.waitForURL(/\/inventory\.html/);
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.first().click();
    await this.page.waitForURL(/\/checkout-step-one\.html/);
  }
}
