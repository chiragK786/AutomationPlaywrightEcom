import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly title: Locator;
  readonly inventoryList: Locator;
  readonly inventoryItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly burgerMenu: Locator;
  readonly logoutLink: Locator;
  readonly resetAppState: Locator;
  readonly aboutLink: Locator;
  readonly allItemsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.inventoryList = page.locator('[data-test="inventory-list"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.burgerMenu = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.resetAppState = page.locator('[data-test="reset-sidebar-link"]');
    this.aboutLink = page.locator('[data-test="about-sidebar-link"]');
    this.allItemsLink = page.locator('[data-test="inventory-sidebar-link"]');
  }

  async expectLoaded() {
    await this.waitForUrl(/inventory/);
    await expect(this.title).toHaveText('Products');
    await this.expectVisible(this.inventoryList);
  }

  async getProductCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  async getProductNames(): Promise<string[]> {
    return this.page.locator('[data-test="inventory-item-name"]').allInnerTexts();
  }

  async getProductPrices(): Promise<number[]> {
    const texts = await this.page.locator('[data-test="inventory-item-price"]').allInnerTexts();
    return texts.map((t) => parseFloat(t.replace('$', '')));
  }

  addToCartButton(productId: string): Locator {
    return this.page.locator(`[data-test="add-to-cart-${productId}"]`);
  }

  removeFromCartButton(productId: string): Locator {
    return this.page.locator(`[data-test="remove-${productId}"]`);
  }

  productNameLink(name: string): Locator {
    return this.page.locator('[data-test="inventory-item-name"]', { hasText: name });
  }

  async addProductById(productId: string) {
    await this.addToCartButton(productId).click();
  }

  async removeProductById(productId: string) {
    await this.removeFromCartButton(productId).click();
  }

  async openProduct(name: string) {
    await this.productNameLink(name).click();
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async getCartCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible().catch(() => false))) {
      return 0;
    }
    const text = await this.cartBadge.innerText();
    return parseInt(text, 10);
  }

  async openCart() {
    await this.cartLink.click();
  }

  async openMenu() {
    await this.burgerMenu.click();
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async resetState() {
    await this.openMenu();
    await this.resetAppState.click();
  }
}
