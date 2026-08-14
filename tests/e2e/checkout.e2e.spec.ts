import { test, expect } from '../../src/fixtures/testFixtures';
import { USERS, PRODUCTS, CHECKOUT } from '../../src/data/testData';
import { roundMoney } from '../../src/helpers/authHelper';

test.describe('End-to-end purchase journeys @e2e', () => {
  test('complete checkout for a single product', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.expectLoaded();

    await inventoryPage.addProductById(PRODUCTS.backpack.id);
    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    expect(await cartPage.getItemNames()).toContain(PRODUCTS.backpack.name);

    await cartPage.proceedToCheckout();
    await checkoutPage.expectInfoStep();
    await checkoutPage.fillCustomerInfo(CHECKOUT.valid);
    await checkoutPage.continue();

    await checkoutPage.expectOverviewStep();
    const names = await checkoutPage.itemNames.allInnerTexts();
    expect(names).toContain(PRODUCTS.backpack.name);

    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();
    expect(total).toBe(roundMoney(subtotal + tax));

    await checkoutPage.finish();
    await checkoutPage.expectCompleteStep();
    await expect(checkoutPage.completeText).toContainText('dispatched');

    await checkoutPage.returnHome();
    await inventoryPage.expectLoaded();
  });

  test('multi-item checkout keeps totals consistent', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.expectLoaded();

    const picks = [PRODUCTS.bikeLight, PRODUCTS.boltTshirt, PRODUCTS.fleeceJacket];
    for (const p of picks) {
      await inventoryPage.addProductById(p.id);
    }
    expect(await inventoryPage.getCartCount()).toBe(picks.length);

    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo(CHECKOUT.valid);
    await checkoutPage.continue();
    await checkoutPage.expectOverviewStep();

    const overviewNames = await checkoutPage.itemNames.allInnerTexts();
    for (const p of picks) {
      expect(overviewNames).toContain(p.name);
    }

    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();

    expect(subtotal).toBeGreaterThan(0);
    expect(tax).toBeGreaterThan(0);
    expect(total).toBe(roundMoney(subtotal + tax));

    await checkoutPage.finish();
    await checkoutPage.expectCompleteStep();
  });

  test('user can abandon checkout and still keep cart items', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.addProductById(PRODUCTS.onesie.id);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.expectInfoStep();
    await checkoutPage.cancel();
    await cartPage.expectLoaded();
    expect(await cartPage.getItemCount()).toBe(1);
  });
});
