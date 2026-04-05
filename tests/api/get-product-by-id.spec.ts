// API TEST: GET /products/{id}
// This test fetches a single product by its ID and verifies:
// 1. The HTTP status code is 200
// 2. The returned product's ID matches what we requested
// 3. The product has the correct schema (all expected fields)

import { test } from '@playwright/test';
import { verifyStatusCode, verifyProductSchema, verifyProductMatchesId } from '../../fixtures/api-verifiers';

test.describe('GET /products/{id}', () => {
  test('should return 200 and the correct product', async ({ request }) => {
    // First, get the list of products so we can grab a valid product ID
    const listResponse = await request.get('/products');
    const listBody = await listResponse.json();
    // Use the first product's ID from the list
    const productId = listBody.data[0].id;

    // Now fetch that specific product by its ID
    const response = await request.get(`/products/${productId}`);
    await verifyStatusCode(response, 200);

    const product = await response.json();
    // Verify the returned product has the same ID we requested
    await verifyProductMatchesId(product, productId);
    // Verify the product has all the expected fields
    await verifyProductSchema(product);
  });
});
