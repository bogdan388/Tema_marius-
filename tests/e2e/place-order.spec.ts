// E2E TEST: Place Order
// Tests the complete order flow: add to cart -> checkout -> fill info -> finish.
// Uses @faker-js/faker to generate random customer data (first name, last name, zip code).
// This ensures the test uses different data every run, making it more realistic.

import { test } from '../../fixtures/base';

// Faker is a library that generates realistic fake data (names, addresses, emails, etc.)
// We use it to generate random first/last names and zip codes for checkout.
import { faker } from '@faker-js/faker';

const PRODUCT_NAME = 'Sauce Labs Backpack';

test.describe('Place Order', () => {
  // Login before each test
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login();
  });

  // Full order flow: add product -> cart -> checkout -> fill info -> finish -> verify confirmation
  test('should place an order with randomly generated first name', async ({
    productsPage,
    cartPage,
    checkoutPage,
  }) => {
    // Step 1: Add product to cart and go to cart
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.openCart();

    // Step 2: Click Checkout to start the checkout flow
    await cartPage.checkout();

    // Step 3: Fill in shipping information with randomly generated data
    // faker.person.firstName() generates names like "John", "Maria", "Ahmed"
    // faker.location.zipCode() generates zip codes like "10001", "90210"
    await checkoutPage.fillInformation(
      faker.person.firstName(),
      faker.person.lastName(),
      faker.location.zipCode(),
    );

    // Step 4: Complete the order
    await checkoutPage.finishOrder();

    // Step 5: Verify the success message
    await checkoutPage.verifyOrderComplete();
  });
});
