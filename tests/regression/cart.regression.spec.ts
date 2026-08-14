import { test, expect } from '../../src/fixtures/testFixtures';
import { USERS, PRODUCTS } from '../../src/data/testData';

test.describe('Cart operations @regression', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.expectLoaded();
  });

  test('multiple items can be added and appear in cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductById(PRODUCTS.backpack.id);
    await inventoryPage.addProductById(PRODUCTS.bikeLight.id);
    await inventoryPage.addProductById(PRODUCTS.boltTshirt.id);

    expect(await inventoryPage.getCartCount()).toBe(3);

    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    expect(await cartPage.getItemCount()).toBe(3);

    const names = await cartPage.getItemNames();
    expect(names).toEqual(
      expect.arrayContaining([
        PRODUCTS.backpack.name,
        PRODUCTS.bikeLight.name,
        PRODUCTS.boltTshirt.name,
      ]),
    );
  });

  test('removing an item from cart decreases count', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductById(PRODUCTS.fleeceJacket.id);
    await inventoryPage.addProductById(PRODUCTS.onesie.id);
    await inventoryPage.openCart();
    await cartPage.expectLoaded();

    await cartPage.removeItem(PRODUCTS.onesie.id);
    expect(await cartPage.getItemCount()).toBe(1);
    expect(await cartPage.getItemNames()).toEqual([PRODUCTS.fleeceJacket.name]);
  });

  test('continue shopping returns to inventory', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductById(PRODUCTS.backpack.id);
    await inventoryPage.openCart();
    await cartPage.goBackToShopping();
    await inventoryPage.expectLoaded();
    // badge should still reflect previous add
    expect(await inventoryPage.getCartCount()).toBe(1);
  });

  test('remove on inventory flips button back to Add', async ({ inventoryPage }) => {
    const addBtn = inventoryPage.addToCartButton(PRODUCTS.redTshirt.id);
    await addBtn.click();
    await expect(inventoryPage.removeFromCartButton(PRODUCTS.redTshirt.id)).toBeVisible();

    await inventoryPage.removeProductById(PRODUCTS.redTshirt.id);
    await expect(addBtn).toBeVisible();
    expect(await inventoryPage.getCartCount()).toBe(0);
  });
});
