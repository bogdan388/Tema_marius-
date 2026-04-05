// BASE FIXTURES FILE
// This file creates "custom fixtures" — a Playwright feature that automatically
// creates page objects for your tests. Instead of manually writing:
//   const loginPage = new LoginPage(page);
// in every test, you just add "loginPage" to the test's parameters and Playwright
// creates it for you automatically. This is called dependency injection.

// We import 'test' from Playwright and rename it to 'base' because we're going to
// extend it (add our own stuff to it) and export our enhanced version as 'test'
import { test as base } from '@playwright/test';

// Import all our Page Object classes
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// TypeScript type that defines what custom fixtures we're adding.
// This gives us autocomplete when we use these in tests.
type Pages = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

// Extend the base test with our custom page fixtures.
// Now when a test asks for { loginPage }, Playwright will:
// 1. Create a new browser page
// 2. Pass it to new LoginPage(page)
// 3. Give the LoginPage instance to the test
// 4. Clean up after the test is done
export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    // Create a LoginPage instance and give it to the test via use()
    await use(new LoginPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});
