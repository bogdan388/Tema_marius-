import { test } from '../../fixtures/base';

test.describe('User Authentication', () => {
  test('should login successfully', async ({ loginPage, productsPage }) => {
    await loginPage.goto();
    await loginPage.login();
    await productsPage.verifyPageLoaded();
  });

  test('should logout successfully', async ({ loginPage, productsPage }) => {
    await loginPage.goto();
    await loginPage.login();
    await productsPage.verifyPageLoaded();

    await productsPage.logout();
    await loginPage.verifyLoginButtonVisible();
  });

  test('should show error for invalid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('invalid_user', 'wrong_password');
    await loginPage.verifyErrorMessage(
      'Username and password do not match any user in this service',
    );
  });
});
