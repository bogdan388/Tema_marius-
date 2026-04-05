// ============================================================
// E2E TEST: Checkout — Cart Management
// ============================================================
// Tests adding and removing products from the shopping cart.
// Uses test.beforeEach() to login before every test so each test
// starts from a clean, logged-in state.
// ============================================================

import { test } from '../../fixtures/base';

// 'const' declares a constant. UPPER_CASE naming is a convention for values
// that never change throughout the program. The product name used in all tests.
const PRODUCT_NAME = 'Sauce Labs Backpack';

test.describe('Checkout - Cart Management', () => {
  // test.beforeEach() runs BEFORE each individual test in this describe block.
  // Every test starts fresh: navigate to the site and login.
  // This is different from test.beforeAll() which runs once before ALL tests.
  // WHY beforeEach and not beforeAll? Because each Playwright test gets its own
  // browser page — state doesn't carry between tests. We need to login every time.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login();
  });

  // TEST 1: Add a product to the cart and verify the UI updates
  test('should add a product to the cart', async ({ productsPage }) => {
    await productsPage.addToCart(PRODUCT_NAME); // Click "Add to cart"
    await productsPage.verifyCartBadge('1'); // Cart icon shows "1"
    await productsPage.verifyRemoveButtonVisible(PRODUCT_NAME); // Button says "Remove" now
  });

  // TEST 2: Add then remove a product from the products page
  test('should remove a product from the cart', async ({ productsPage }) => {
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.verifyCartBadge('1'); // Confirm it was added

    await productsPage.removeFromCart(PRODUCT_NAME); // Click "Remove"
    await productsPage.verifyCartBadgeNotVisible(); // Badge gone (cart empty)
    await productsPage.verifyAddToCartButtonVisible(PRODUCT_NAME); // Button back to "Add to cart"
  });

  // TEST 3: Add a product, navigate to the cart page, verify it's there
  // This test uses TWO page objects (productsPage AND cartPage) because
  // we interact with two different pages.
  test('should show product in cart page after adding', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.openCart(); // Click cart icon → navigate to cart page
    await cartPage.verifyItemVisible(PRODUCT_NAME); // Product should be in the cart
  });

  // TEST 4: Add a product, go to cart, remove it from the cart page
  test('should remove product from cart page', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.openCart();

    await cartPage.removeItem(PRODUCT_NAME); // Click Remove on the cart page
    await cartPage.verifyItemNotVisible(PRODUCT_NAME); // Product should disappear
  });
});
