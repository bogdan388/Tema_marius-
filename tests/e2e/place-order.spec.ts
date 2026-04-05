import { test } from '../../fixtures/base';
import { faker } from '@faker-js/faker';

const PRODUCT_NAME = 'Sauce Labs Backpack';

test.describe('Place Order', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login();
  });

  test('should place an order with randomly generated first name', async ({
    productsPage,
    cartPage,
    checkoutPage,
  }) => {
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillInformation(
      faker.person.firstName(),
      faker.person.lastName(),
      faker.location.zipCode(),
    );
    await checkoutPage.finishOrder();
    await checkoutPage.verifyOrderComplete();
  });
});
