import { test, expect } from '../../src/fixtures/testFixtures';
import { USERS, PRODUCTS, SORT_OPTIONS } from '../../src/data/testData';
import { isSortedAscending, isSortedDescending } from '../../src/helpers/authHelper';

test.describe('Inventory & catalog @regression', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.expectLoaded();
  });

  test('product catalog shows six items with name and price', async ({ inventoryPage }) => {
    const names = await inventoryPage.getProductNames();
    const prices = await inventoryPage.getProductPrices();

    expect(names).toHaveLength(6);
    expect(prices).toHaveLength(6);
    expect(names).toContain(PRODUCTS.backpack.name);
    prices.forEach((p) => expect(p).toBeGreaterThan(0));
  });

  test('sort by name A→Z', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.nameAsc);
    const names = await inventoryPage.getProductNames();
    expect(isSortedAscending(names.map((n) => n.toLowerCase()))).toBeTruthy();
  });

  test('sort by name Z→A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.nameDesc);
    const names = await inventoryPage.getProductNames();
    expect(isSortedDescending(names.map((n) => n.toLowerCase()))).toBeTruthy();
  });

  test('sort by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.priceLowHigh);
    const prices = await inventoryPage.getProductPrices();
    expect(isSortedAscending(prices)).toBeTruthy();
  });

  test('sort by price high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.priceHighLow);
    const prices = await inventoryPage.getProductPrices();
    expect(isSortedDescending(prices)).toBeTruthy();
  });

  test('opening product details shows matching name', async ({
    inventoryPage,
    productDetailsPage,
  }) => {
    await inventoryPage.openProduct(PRODUCTS.bikeLight.name);
    await productDetailsPage.expectLoaded();
    expect(await productDetailsPage.getName()).toBe(PRODUCTS.bikeLight.name);
    await expect(productDetailsPage.productImage).toBeVisible();
  });

  test('add / remove from product details updates cart badge', async ({
    inventoryPage,
    productDetailsPage,
  }) => {
    await inventoryPage.openProduct(PRODUCTS.onesie.name);
    await productDetailsPage.expectLoaded();
    await productDetailsPage.addToCartFromDetails();
    expect(await inventoryPage.getCartCount()).toBe(1);

    await productDetailsPage.removeFromDetails();
    expect(await inventoryPage.getCartCount()).toBe(0);
  });

  test('logout returns user to login screen', async ({ inventoryPage, loginPage }) => {
    await inventoryPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.page).toHaveURL(/saucedemo\.com\/?$/);
  });
});
