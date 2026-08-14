import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly title: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShopping: Locator;
  readonly cartList: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShopping = page.locator('[data-test="continue-shopping"]');
    this.cartList = page.locator('[data-test="cart-list"]');
  }

  async expectLoaded() {
    await this.waitForUrl(/cart/);
    await expect(this.title).toHaveText('Your Cart');
  }

  async getItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async getItemNames(): Promise<string[]> {
    return this.page.locator('[data-test="inventory-item-name"]').allInnerTexts();
  }

  removeButton(productId: string): Locator {
    return this.page.locator(`[data-test="remove-${productId}"]`);
  }

  async removeItem(productId: string) {
    await this.removeButton(productId).click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async goBackToShopping() {
    await this.continueShopping.click();
  }
}
