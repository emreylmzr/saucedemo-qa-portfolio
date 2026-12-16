import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorBanner: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByTestId('username').or(page.getByPlaceholder('Username'));
    this.passwordInput = page.getByTestId('password').or(page.getByPlaceholder('Password'));
    this.loginButton = page.getByTestId('login-button').or(page.getByRole('button', { name: 'Login' }));
    this.errorBanner = page.getByTestId('error');
  }

  async goto(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.first().fill(username);
    await this.passwordInput.first().fill(password);
    await this.loginButton.first().click();
  }

  async getErrorMessage(): Promise<string> {
    await this.errorBanner.waitFor({ state: 'visible' });
    return (await this.errorBanner.innerText()).trim();
  }
}
