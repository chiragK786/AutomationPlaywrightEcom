import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
  readonly backButton: Locator;
  readonly productName: Locator;
  readonly productDesc: Locator;
  readonly productPrice: Locator;
  readonly productImage: Locator;
  readonly addToCart: Locator;
  readonly removeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.backButton = page.locator('[data-test="back-to-products"]');
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.productDesc = page.locator('[data-test="inventory-item-desc"]');
    this.productPrice = page.locator('[data-test="inventory-item-price"]');
    this.productImage = page.locator('.inventory_details_img');
    this.addToCart = page.locator('button[data-test^="add-to-cart"]');
    this.removeButton = page.locator('button[data-test^="remove"]');
  }

  async expectLoaded() {
    await this.waitForUrl(/inventory-item/);
    await this.expectVisible(this.productName);
    await this.expectVisible(this.productPrice);
  }

  async addToCartFromDetails() {
    await this.addToCart.click();
  }

  async removeFromDetails() {
    await this.removeButton.click();
  }

  async goBack() {
    await this.backButton.click();
  }

  async getName(): Promise<string> {
    return this.getText(this.productName);
  }

  async getPrice(): Promise<string> {
    return this.getText(this.productPrice);
  }
}
