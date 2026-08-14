import { test, expect } from '../../src/fixtures/testFixtures';
import { USERS, PRODUCTS, CHECKOUT, ERROR_MESSAGES } from '../../src/data/testData';

test.describe('Checkout validation @negative', () => {
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.expectLoaded();
    await inventoryPage.addProductById(PRODUCTS.backpack.id);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
  });

  test('first name required', async ({ checkoutPage }) => {
    await checkoutPage.expectInfoStep();
    await checkoutPage.fillCustomerInfo(CHECKOUT.missingFirstName);
    await checkoutPage.continue();

    expect(await checkoutPage.getErrorText()).toBe(ERROR_MESSAGES.firstNameRequired);
  });

  test('last name required', async ({ checkoutPage }) => {
    await checkoutPage.expectInfoStep();
    await checkoutPage.fillCustomerInfo(CHECKOUT.missingLastName);
    await checkoutPage.continue();

    expect(await checkoutPage.getErrorText()).toBe(ERROR_MESSAGES.lastNameRequired);
  });

  test('postal code required', async ({ checkoutPage }) => {
    await checkoutPage.expectInfoStep();
    await checkoutPage.fillCustomerInfo(CHECKOUT.missingPostal);
    await checkoutPage.continue();

    expect(await checkoutPage.getErrorText()).toBe(ERROR_MESSAGES.postalRequired);
  });

  test('cancel on info step returns to cart', async ({ checkoutPage, cartPage }) => {
    await checkoutPage.expectInfoStep();
    await checkoutPage.cancel();
    await cartPage.expectLoaded();
  });
});
