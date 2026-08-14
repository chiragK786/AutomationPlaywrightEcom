import { test, expect } from '../../src/fixtures/testFixtures';
import { USERS, PRODUCTS } from '../../src/data/testData';

test.describe('Smoke @smoke', () => {
  test('login page loads with expected controls', async ({ loginPage }) => {
    await loginPage.open();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeEnabled();
  });

  test('standard user can sign in and see products', async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.expectLoaded();

    const count = await inventoryPage.getProductCount();
    expect(count).toBe(6);
  });

  test('user can add a product and see cart badge update', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.expectLoaded();

    await inventoryPage.addProductById(PRODUCTS.backpack.id);
    expect(await inventoryPage.getCartCount()).toBe(1);
  });

  test('cart page opens from header', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.expectLoaded();
    await inventoryPage.openCart();
    await cartPage.expectLoaded();
  });
});
