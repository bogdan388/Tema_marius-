// E2E TEST: User Authentication
// Tests the login and logout flows on saucedemo.com.
// Notice how clean this file is — no selectors, no expect() calls.
// Everything is abstracted into page object methods.

// We import 'test' from our custom base.ts (NOT from @playwright/test)
// This gives us the custom fixtures: loginPage, productsPage, etc.
import { test } from '../../fixtures/base';

test.describe('User Authentication', () => {
  // Test 1: Happy path — login with valid credentials
  test('should login successfully', async ({ loginPage, productsPage }) => {
    await loginPage.goto(); // Navigate to the login page
    await loginPage.login(); // Login with default credentials (standard_user / secret_sauce)
    await productsPage.verifyPageLoaded(); // Verify we landed on the products page
  });

  // Test 2: Login then logout
  test('should logout successfully', async ({ loginPage, productsPage }) => {
    await loginPage.goto();
    await loginPage.login();
    await productsPage.verifyPageLoaded(); // Make sure we're logged in first

    await productsPage.logout(); // Open burger menu and click Logout
    await loginPage.verifyLoginButtonVisible(); // Verify we're back on the login page
  });

  // Test 3: Negative test — login with wrong credentials
  test('should show error for invalid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('invalid_user', 'wrong_password'); // Pass wrong credentials
    await loginPage.verifyErrorMessage(
      'Username and password do not match any user in this service',
    );
  });
});
