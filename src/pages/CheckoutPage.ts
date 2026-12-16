import type { Locator, Page } from '@playwright/test';
import { parseDollarCents } from '../utils/checkout-math.js';
import { BasePage } from './BasePage.js';

export interface CheckoutSummary {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
}

export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly finishButton: Locator;
  readonly backHomeButton: Locator;
  readonly errorBanner: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName').or(page.getByPlaceholder('First Name'));
    this.lastNameInput = page.getByTestId('lastName').or(page.getByPlaceholder('Last Name'));
    this.postalCodeInput = page.getByTestId('postalCode').or(page.getByPlaceholder('Zip/Postal Code'));
    this.continueButton = page.getByTestId('continue').or(page.getByRole('button', { name: 'Continue' }));
    this.cancelButton = page.getByTestId('cancel').or(page.getByRole('button', { name: 'Cancel' }));
    this.finishButton = page.getByTestId('finish').or(page.getByRole('button', { name: 'Finish' }));
    this.backHomeButton = page.getByTestId('back-to-products').or(page.getByRole('button', { name: 'Back Home' }));
    this.errorBanner = page.getByTestId('error');
    this.completeHeader = page.getByTestId('complete-header').or(page.locator('.complete-header'));
  }

  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.first().fill(firstName);
    await this.lastNameInput.first().fill(lastName);
    await this.postalCodeInput.first().fill(postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.first().click();
  }

  async getErrorMessage(): Promise<string> {
    await this.errorBanner.waitFor({ state: 'visible' });
    return (await this.errorBanner.innerText()).trim();
  }

  async getSummaryAmounts(): Promise<CheckoutSummary> {
    const subtotalLabel = this.page.getByTestId('subtotal-label');
    await subtotalLabel.waitFor({ state: 'visible' });

    const subtotalText = await subtotalLabel.innerText();
    const taxText = await this.page.getByTestId('tax-label').innerText();
    const totalText = await this.page.getByTestId('total-label').innerText();

    return {
      subtotalCents: parseDollarCents(subtotalText),
      taxCents: parseDollarCents(taxText),
      totalCents: parseDollarCents(totalText),
    };
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.first().click();
    await this.page.waitForURL(/\/checkout-complete\.html/);
    await this.completeHeader.first().waitFor({ state: 'visible' });
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.first().click();
    await this.page.waitForURL(/\/inventory\.html/);
  }
}
