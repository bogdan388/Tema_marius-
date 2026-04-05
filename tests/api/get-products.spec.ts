// ============================================================
// API TEST: GET /products
// ============================================================
// This test sends an HTTP GET request to the /products endpoint
// and validates the response structure (schema validation).
// ============================================================

// 'import { test }' brings in Playwright's test runner.
// We import from '@playwright/test' (not our custom base.ts) because API tests
// don't need browser page objects — they only make HTTP requests.
import { test } from '@playwright/test';

// Import our reusable verification functions.
// '../../' means "go up two directories" from this file's location:
// tests/api/ → tests/ → project root → fixtures/api-verifiers
import {
  verifyStatusCode,
  verifyPaginationSchema,
  verifyProductSchema,
  verifyCategorySchema,
  verifyBrandSchema,
} from '../../fixtures/api-verifiers';

// test.describe() groups related tests into a "test suite".
// The string 'GET /products' is the suite name — it appears in test output.
// The arrow function () => { } contains all the tests in this suite.
test.describe('GET /products', () => {
  // test() defines a single test case.
  // First argument: test name (describes what we're testing).
  // Second argument: async function that runs the test.
  // '{ request }' destructures the 'request' fixture from Playwright —
  // it's an HTTP client that can make API calls. Playwright creates it automatically.
  // The baseURL from playwright.config.ts is automatically prepended to all request URLs.
  test('should return 200 and match response schema', async ({ request }) => {
    // request.get('/products') sends an HTTP GET request.
    // Because the 'api' project has baseURL: 'https://api.practicesoftwaretesting.com',
    // this becomes: GET https://api.practicesoftwaretesting.com/products
    // 'await' pauses until the server responds.
    // 'const' declares a variable that can't be reassigned.
    const response = await request.get('/products');

    // Verify the server returned HTTP 200 (OK — the standard success status code)
    await verifyStatusCode(response, 200);

    // .json() parses the response body from a JSON string into a JavaScript object.
    // JSON (JavaScript Object Notation) is the standard data format for APIs.
    const body = await response.json();

    // Verify the pagination wrapper has the expected structure
    // (current_page, data array, total count, etc.)
    await verifyPaginationSchema(body);

    // body.data is an array of products. [0] gets the FIRST element (arrays start at index 0).
    const product = body.data[0];

    // Verify the product object has all expected fields (id, name, price, etc.)
    await verifyProductSchema(product);

    // Verify nested objects also have the right structure.
    // product.category is an object like { id: "...", name: "Pliers", slug: "pliers" }
    await verifyCategorySchema(product.category);
    // product.brand is an object like { id: "...", name: "ForgeFlex Tools" }
    await verifyBrandSchema(product.brand);
  });
});
