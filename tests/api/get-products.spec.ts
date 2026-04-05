// API TEST: GET /products
// This test hits the /products endpoint and verifies:
// 1. The HTTP status code is 200 (OK)
// 2. The response body has the correct pagination structure
// 3. Each product object has the expected fields (schema validation)
// 4. Nested objects (category, brand) also have the right structure

// We import 'test' from Playwright (not our custom base.ts, because API tests don't need page objects)
import { test } from '@playwright/test';

// Import our reusable verification functions from the verifiers file
import {
  verifyStatusCode,
  verifyPaginationSchema,
  verifyProductSchema,
  verifyCategorySchema,
  verifyBrandSchema,
} from '../../fixtures/api-verifiers';

// test.describe() groups related tests together (like a test suite)
test.describe('GET /products', () => {
  // 'request' is a Playwright fixture that lets us make HTTP requests.
  // It automatically prepends the baseURL from playwright.config.ts
  test('should return 200 and match response schema', async ({ request }) => {
    // Send a GET request to /products (Playwright adds the base URL automatically)
    const response = await request.get('/products');
    // Verify the server responded with 200 OK
    await verifyStatusCode(response, 200);

    // Parse the JSON response body
    const body = await response.json();
    // Verify the pagination wrapper (current_page, data, total, etc.)
    await verifyPaginationSchema(body);

    // Grab the first product and verify its structure
    const product = body.data[0];
    await verifyProductSchema(product); // Check product fields (id, name, price, etc.)
    await verifyCategorySchema(product.category); // Check nested category (id, name, slug)
    await verifyBrandSchema(product.brand); // Check nested brand (id, name)
  });
});
