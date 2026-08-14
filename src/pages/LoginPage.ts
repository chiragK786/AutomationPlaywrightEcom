import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorBanner: Locator;
  readonly loginLogo: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorBanner = page.locator('[data-test="error"]');
    this.loginLogo = page.locator('.login_logo');
  }

  async open() {
    await this.goto('/');
    await this.expectVisible(this.loginLogo);
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginAs(credentials: { username: string; password: string }) {
    await this.login(credentials.username, credentials.password);
  }

  async getErrorText(): Promise<string> {
    await this.expectVisible(this.errorBanner);
    return this.getText(this.errorBanner);
  }

  async isErrorDisplayed(): Promise<boolean> {
    return this.isVisible(this.errorBanner);
  }
}
