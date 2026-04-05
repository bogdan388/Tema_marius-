// ============================================================
// CUSTOM FIXTURES FILE (base.ts)
// ============================================================
// This file creates "custom fixtures" — a Playwright feature that automatically
// creates objects for your tests using dependency injection.
//
// WHAT IS DEPENDENCY INJECTION?
// Instead of manually creating objects in every test:
//   const loginPage = new LoginPage(page);  // you'd have to write this in EVERY test
// You just declare what you need in the test's parameters:
//   test('...', async ({ loginPage }) => { ... })
// And Playwright creates it for you automatically. That's dependency injection —
// the framework "injects" the dependency (loginPage) into your test.
// ============================================================

// 'import { test as base }' imports the 'test' object from Playwright and renames it to 'base'.
// We rename it because we're going to create our OWN 'test' object by extending this one.
// 'as' is the rename syntax — "import test, but call it base in this file."
import { test as base } from '@playwright/test';

// Import all our Page Object classes from the pages/ folder.
// Each class knows how to interact with one page of the website.
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// 'type' defines a TypeScript type — it describes the SHAPE of data without creating any code.
// This type says: "an object with these 4 properties, each being an instance of a Page class."
// TypeScript uses this at compile time for autocomplete and error checking.
// It gets erased when the code runs — JavaScript doesn't have types at runtime.
type Pages = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

// 'export' makes this variable available to other files that import from this file.
// 'const test' creates our custom test object that has page fixtures built in.
// 'base.extend<Pages>({...})' takes the original Playwright 'test' and adds our custom fixtures.
// '<Pages>' is a "generic type parameter" — it tells TypeScript what types our fixtures have.
export const test = base.extend<Pages>({
  // Each property here defines a fixture.
  // The name (e.g., 'loginPage') is what tests will use to request this fixture.

  // 'async' marks this as an asynchronous function (it can use 'await').
  // '{ page }' destructures the built-in 'page' fixture from Playwright (the browser tab).
  // 'use' is a special Playwright function — you call it with the fixture value,
  // and Playwright gives that value to the test. When the test finishes, cleanup happens automatically.
  loginPage: async ({ page }, use) => {
    // 'new LoginPage(page)' creates a new instance of the LoginPage class,
    // passing the browser page so LoginPage can interact with it.
    // 'await use(...)' gives this instance to the test.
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
