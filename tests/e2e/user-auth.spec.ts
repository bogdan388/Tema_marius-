// ============================================================
// E2E TEST: User Authentication
// ============================================================
// Tests the login and logout flows on saucedemo.com using a real browser.
// "E2E" means End-to-End — we test the full flow as a real user would experience it.
//
// Notice how clean this file is:
// - No selectors (they live in page objects)
// - No expect() calls (they're wrapped in verify methods)
// - No test data (it comes from page object defaults or data files)
// The test reads like a plain English script of what a user does.
// ============================================================

// We import 'test' from OUR custom base.ts, NOT from '@playwright/test'.
// This is crucial — our custom 'test' has the page fixtures (loginPage, productsPage, etc.).
// If we imported from '@playwright/test', we'd only get the default 'page' fixture.
import { test } from '../../fixtures/base';

// test.describe() creates a test suite — a logical group of related tests.
test.describe('User Authentication', () => {
  // TEST 1: Happy path — login with valid default credentials
  // 'async ({ loginPage, productsPage })' — Playwright automatically creates these
  // page objects for us thanks to the fixtures defined in base.ts.
  // Each test gets a FRESH browser page (no state leaks between tests).
  test('should login successfully', async ({ loginPage, productsPage }) => {
    await loginPage.goto(); // Navigate to saucedemo.com
    await loginPage.login(); // Login with default creds (standard_user / secret_sauce)
    await productsPage.verifyPageLoaded(); // Assert we landed on the products page
  });

  // TEST 2: Login, then logout, then verify we're back on the login page
  test('should logout successfully', async ({ loginPage, productsPage }) => {
    await loginPage.goto();
    await loginPage.login();
    await productsPage.verifyPageLoaded(); // Make sure login worked first

    await productsPage.logout(); // Open burger menu → click Logout
    await loginPage.verifyLoginButtonVisible(); // Back on login page = login button visible
  });

  // TEST 3: Negative test — try to login with wrong credentials
  // We pass custom arguments to login() to override the defaults.
  test('should show error for invalid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('invalid_user', 'wrong_password'); // Override default credentials
    // Verify the error message text matches what the app displays
    await loginPage.verifyErrorMessage(
      'Username and password do not match any user in this service',
    );
  });
});
