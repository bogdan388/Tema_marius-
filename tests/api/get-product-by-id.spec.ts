// ============================================================
// API TEST: GET /products/{id}
// ============================================================
// This test fetches a single product by its ID and verifies:
// 1. Status code is 200
// 2. The returned product's ID matches what we requested
// 3. The product object has the correct schema
// ============================================================

import { test } from '@playwright/test';
import { verifyStatusCode, verifyProductSchema, verifyProductMatchesId } from '../../fixtures/api-verifiers';

test.describe('GET /products/{id}', () => {
  test('should return 200 and the correct product', async ({ request }) => {
    // First, we need a valid product ID. We get it by fetching the product list.
    // This is a common API testing pattern: call a LIST endpoint to get valid IDs,
    // then use one of those IDs to test the DETAIL endpoint.
    const listResponse = await request.get('/products');
    // .json() converts the response body from JSON text to a JavaScript object.
    const listBody = await listResponse.json();
    // Get the ID of the first product in the list.
    // listBody.data is an array, [0] gets the first element, .id gets its ID property.
    const productId = listBody.data[0].id;

    // Now fetch that specific product using a TEMPLATE LITERAL.
    // `/products/${productId}` creates a URL like: /products/01KNEMSRPX56M18F797TS4RY4T
    // The ${} syntax embeds a variable's value inside a backtick string.
    const response = await request.get(`/products/${productId}`);
    await verifyStatusCode(response, 200);

    // Parse the single product from the response
    const product = await response.json();
    // Make sure we got back the same product we asked for
    await verifyProductMatchesId(product, productId);
    // Verify the product object has all expected fields
    await verifyProductSchema(product);
  });
});
