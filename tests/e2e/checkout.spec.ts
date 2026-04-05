// E2E TEST: Checkout - Cart Management
// Tests adding and removing products from the shopping cart.
// Uses beforeEach to login before every test (each test starts fresh).

import { test } from '../../fixtures/base';

// The product we'll use in all cart tests
const PRODUCT_NAME = 'Sauce Labs Backpack';

test.describe('Checkout - Cart Management', () => {
  // beforeEach runs BEFORE each individual test in this describe block.
  // Every test starts logged in on the products page.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login();
  });

  // Test 1: Add a product and verify the cart badge updates
  test('should add a product to the cart', async ({ productsPage }) => {
    await productsPage.addToCart(PRODUCT_NAME); // Click "Add to cart"
    await productsPage.verifyCartBadge('1'); // Cart icon should show "1"
    await productsPage.verifyRemoveButtonVisible(PRODUCT_NAME); // Button changed to "Remove"
  });

  // Test 2: Add then remove a product from the products page
  test('should remove a product from the cart', async ({ productsPage }) => {
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.verifyCartBadge('1');

    await productsPage.removeFromCart(PRODUCT_NAME); // Click "Remove"
    await productsPage.verifyCartBadgeNotVisible(); // Cart badge disappears (cart is empty)
    await productsPage.verifyAddToCartButtonVisible(PRODUCT_NAME); // Button is back to "Add to cart"
  });

  // Test 3: Add a product, go to cart, verify it's there
  test('should show product in cart page after adding', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.openCart(); // Navigate to the cart page
    await cartPage.verifyItemVisible(PRODUCT_NAME); // Product should be in the cart
  });

  // Test 4: Add a product, go to cart, remove it from the cart page
  test('should remove product from cart page', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.openCart();

    await cartPage.removeItem(PRODUCT_NAME); // Click Remove on the cart page
    await cartPage.verifyItemNotVisible(PRODUCT_NAME); // Product should be gone
  });
});
