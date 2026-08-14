import { test, expect } from '../../src/fixtures/testFixtures';
import { USERS } from '../../src/data/testData';

/**
 * Session / access control checks — typical SDET coverage beyond happy path.
 */
test.describe('Session & access control @regression', () => {
  test('inventory is not reachable without authentication', async ({ page }) => {
    await page.goto('/inventory.html');
    // Sauce Demo boots unauthenticated users back to login
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('cart is not reachable without authentication', async ({ page }) => {
    await page.goto('/cart.html');
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });

  test('after logout, browser back does not restore inventory', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.expectLoaded();
    await inventoryPage.logout();
    await expect(loginPage.loginButton).toBeVisible();

    await page.goBack();
    // app should keep the user out of products
    await expect(loginPage.loginButton).toBeVisible();
  });
});
