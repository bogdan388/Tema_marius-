import { test } from '../../fixtures/base';

const PRODUCT_NAME = 'Sauce Labs Backpack';

test.describe('Checkout - Cart Management', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login();
  });

  test('should add a product to the cart', async ({ productsPage }) => {
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.verifyCartBadge('1');
    await productsPage.verifyRemoveButtonVisible(PRODUCT_NAME);
  });

  test('should remove a product from the cart', async ({ productsPage }) => {
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.verifyCartBadge('1');

    await productsPage.removeFromCart(PRODUCT_NAME);
    await productsPage.verifyCartBadgeNotVisible();
    await productsPage.verifyAddToCartButtonVisible(PRODUCT_NAME);
  });

  test('should show product in cart page after adding', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.openCart();
    await cartPage.verifyItemVisible(PRODUCT_NAME);
  });

  test('should remove product from cart page', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.openCart();

    await cartPage.removeItem(PRODUCT_NAME);
    await cartPage.verifyItemNotVisible(PRODUCT_NAME);
  });
});
