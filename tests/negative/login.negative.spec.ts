import { test, expect } from '../../src/fixtures/testFixtures';
import { USERS, ERROR_MESSAGES } from '../../src/data/testData';

test.describe('Login negative paths @negative', () => {
  test('locked out user sees lock message', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.locked);

    const message = await loginPage.getErrorText();
    expect(message).toBe(ERROR_MESSAGES.lockedUser);
    await expect(loginPage.page).not.toHaveURL(/inventory/);
  });

  test('empty username shows validation error', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('', USERS.standard.password);

    expect(await loginPage.getErrorText()).toBe(ERROR_MESSAGES.missingUsername);
  });

  test('empty password shows validation error', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard.username, '');

    expect(await loginPage.getErrorText()).toBe(ERROR_MESSAGES.missingPassword);
  });

  test('both fields empty still requires username', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('', '');

    expect(await loginPage.getErrorText()).toBe(ERROR_MESSAGES.missingUsername);
  });

  test('wrong password is rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard.username, 'not_the_password');

    expect(await loginPage.getErrorText()).toBe(ERROR_MESSAGES.invalidCredentials);
  });

  test('unknown username is rejected', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('ghost_user', USERS.standard.password);

    expect(await loginPage.getErrorText()).toBe(ERROR_MESSAGES.invalidCredentials);
  });
});
