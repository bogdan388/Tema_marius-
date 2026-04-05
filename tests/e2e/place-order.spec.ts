// ============================================================
// E2E TEST: Place Order
// ============================================================
// Tests the complete purchase flow:
//   Login → Add to cart → Open cart → Checkout → Fill info → Finish → Verify confirmation
//
// Uses @faker-js/faker to generate random customer data every run.
// This makes the test more realistic and prevents hardcoded test data issues.
// ============================================================

import { test } from '../../fixtures/base';

// Faker is a library that generates realistic fake data.
// 'import { faker }' uses NAMED IMPORT — we extract the 'faker' object from the package.
// faker.person.firstName() → "Maria", "John", "Ahmed" (random each time)
// faker.location.zipCode() → "10001", "90210" (random each time)
// This is better than hardcoded values because:
// 1. Tests use different data each run (catches edge cases)
// 2. No risk of data conflicts when running tests in parallel
import { faker } from '@faker-js/faker';

const PRODUCT_NAME = 'Sauce Labs Backpack';

test.describe('Place Order', () => {
  // Login before each test
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login();
  });

  // This test uses THREE page objects because the flow crosses three pages:
  // Products page → Cart page → Checkout page
  // Playwright creates all three automatically via our fixtures.
  test('should place an order with randomly generated first name', async ({
    productsPage,
    cartPage,
    checkoutPage,
  }) => {
    // STEP 1: Add product to cart and navigate to cart
    await productsPage.addToCart(PRODUCT_NAME);
    await productsPage.openCart();

    // STEP 2: Start checkout from the cart page
    await cartPage.checkout();

    // STEP 3: Fill in shipping information with random data
    // faker.person.firstName() generates a random first name each run
    // faker.person.lastName() generates a random last name each run
    // faker.location.zipCode() generates a random zip code each run
    await checkoutPage.fillInformation(
      faker.person.firstName(),
      faker.person.lastName(),
      faker.location.zipCode(),
    );

    // STEP 4: Complete the order
    await checkoutPage.finishOrder();

    // STEP 5: Verify the success message
    await checkoutPage.verifyOrderComplete();
  });
});
