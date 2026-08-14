import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly title: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorBanner: Locator;
  readonly finishButton: Locator;
  readonly summarySubtotal: Locator;
  readonly summaryTax: Locator;
  readonly summaryTotal: Locator;
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHome: Locator;
  readonly itemNames: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorBanner = page.locator('[data-test="error"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.summarySubtotal = page.locator('[data-test="subtotal-label"]');
    this.summaryTax = page.locator('[data-test="tax-label"]');
    this.summaryTotal = page.locator('[data-test="total-label"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
    this.backHome = page.locator('[data-test="back-to-products"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
  }

  async expectInfoStep() {
    await this.waitForUrl(/checkout-step-one/);
    await expect(this.title).toHaveText('Checkout: Your Information');
  }

  async expectOverviewStep() {
    await this.waitForUrl(/checkout-step-two/);
    await expect(this.title).toHaveText('Checkout: Overview');
  }

  async expectCompleteStep() {
    await this.waitForUrl(/checkout-complete/);
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }

  async fillCustomerInfo(info: { firstName: string; lastName: string; postalCode: string }) {
    await this.firstName.fill(info.firstName);
    await this.lastName.fill(info.lastName);
    await this.postalCode.fill(info.postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  async getErrorText(): Promise<string> {
    await this.expectVisible(this.errorBanner);
    return this.getText(this.errorBanner);
  }

  async parseMoney(locator: Locator): Promise<number> {
    const text = await locator.innerText();
    const match = text.match(/\$([\d.]+)/);
    if (!match) {
      throw new Error(`Could not parse money from: ${text}`);
    }
    return parseFloat(match[1]);
  }

  async getSubtotal(): Promise<number> {
    return this.parseMoney(this.summarySubtotal);
  }

  async getTax(): Promise<number> {
    return this.parseMoney(this.summaryTax);
  }

  async getTotal(): Promise<number> {
    return this.parseMoney(this.summaryTotal);
  }

  async returnHome() {
    await this.backHome.click();
  }
}
