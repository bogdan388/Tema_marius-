// ============================================================
// API VERIFIERS
// ============================================================
// This file contains reusable assertion (verification) functions for API responses.
// Instead of writing expect() calls in test files, we wrap them in named functions.
// This way test files read like plain English:
//   await verifyStatusCode(response, 200)    instead of    expect(response.status()).toBe(200)
//   await verifyProductSchema(product)       instead of    expect(product).toHaveProperty('id') ...
// ============================================================

// 'expect' is Playwright's assertion library. It's like "assert" in Python or JUnit.
// It checks if something is true, and if not, the test fails with a descriptive error.
//
// 'type APIResponse' is a TypeScript TYPE IMPORT — it only imports the type definition,
// not any runtime code. Types are erased when TypeScript compiles to JavaScript.
// We need this type so TypeScript knows what methods 'response' has (like .status()).
import { expect, type APIResponse } from '@playwright/test';

// 'async function' defines an asynchronous function.
// ASYNC/AWAIT explained:
// - 'async' on a function means it returns a Promise (a value that arrives later).
// - 'await' pauses execution until the Promise resolves.
// - We need async here because expect() with Playwright can be asynchronous.
//
// 'response: APIResponse' — TypeScript parameter type. Ensures we only pass API responses.
// 'expectedStatus: number' — the HTTP status code we expect (200, 201, 404, etc.)
export async function verifyStatusCode(response: APIResponse, expectedStatus: number) {
  // response.status() returns the HTTP status code (e.g., 200).
  // .toBe() checks for exact equality (like === in JavaScript).
  expect(response.status()).toBe(expectedStatus);
}

// Validates the pagination structure returned by GET /products.
// 'Record<string, unknown>' is a TypeScript type meaning "an object with string keys
// and values of any type." We use 'unknown' instead of 'any' because 'unknown' is safer —
// you have to check the type before using it, while 'any' skips all type checking.
export async function verifyPaginationSchema(body: Record<string, unknown>) {
  // .toHaveProperty() checks that the object has a specific key.
  // This is SCHEMA VALIDATION — we check the SHAPE of the data (what fields exist),
  // not the specific VALUES. If the API removes 'current_page', this test catches it.
  expect(body).toHaveProperty('current_page');
  expect(body).toHaveProperty('data');
  expect(body).toHaveProperty('from');
  expect(body).toHaveProperty('last_page');
  expect(body).toHaveProperty('per_page');
  expect(body).toHaveProperty('to');
  expect(body).toHaveProperty('total');

  // 'typeof' is a JavaScript operator that returns the type of a value as a string.
  // typeof 42 returns 'number', typeof 'hello' returns 'string', typeof true returns 'boolean'.
  expect(typeof body.current_page).toBe('number');

  // Array.isArray() returns true if the value is an array, false otherwise.
  // We check this because body.data should be an array of products.
  expect(Array.isArray(body.data)).toBe(true);

  // 'as unknown[]' is a TYPE ASSERTION (type cast) in TypeScript.
  // It tells TypeScript: "trust me, body.data is an array."
  // We need this because body.data's type is 'unknown' (we defined body as Record<string, unknown>).
  // .length returns the number of items in the array.
  // .toBeGreaterThan(0) asserts the array is not empty.
  expect((body.data as unknown[]).length).toBeGreaterThan(0);
}

// Validates that a product object has all the expected fields and correct types.
// This is called "schema validation" — we verify the SHAPE of the data, not the values.
export async function verifyProductSchema(product: Record<string, unknown>) {
  // Check all required product fields exist
  expect(product).toHaveProperty('id');
  expect(product).toHaveProperty('name');
  expect(product).toHaveProperty('description');
  expect(product).toHaveProperty('price');
  expect(product).toHaveProperty('is_location_offer');
  expect(product).toHaveProperty('is_rental');
  expect(product).toHaveProperty('in_stock');
  expect(product).toHaveProperty('product_image');
  expect(product).toHaveProperty('category');
  expect(product).toHaveProperty('brand');

  // Verify data types of specific fields
  expect(typeof product.name).toBe('string');
  expect(typeof product.price).toBe('number');
  expect(typeof product.in_stock).toBe('boolean');
}

// Validates the nested 'category' object inside a product.
// A product has: { category: { id: "...", name: "Pliers", slug: "pliers" } }
// "slug" is a URL-friendly version of the name (lowercase, no spaces).
export async function verifyCategorySchema(category: Record<string, unknown>) {
  expect(category).toHaveProperty('id');
  expect(category).toHaveProperty('name');
  expect(category).toHaveProperty('slug');
}

// Validates the nested 'brand' object inside a product.
export async function verifyBrandSchema(brand: Record<string, unknown>) {
  expect(brand).toHaveProperty('id');
  expect(brand).toHaveProperty('name');
}

// Checks that a product's ID matches what we expected.
// Used when we fetch a product by ID and want to confirm we got the right one.
export async function verifyProductMatchesId(product: Record<string, unknown>, expectedId: string) {
  // .toBe() uses strict equality (===), meaning same value AND same type.
  expect(product.id).toBe(expectedId);
}

// Validates the response body after registering a new user.
// We pass in the expected values so we can verify the API stored them correctly.
export async function verifyRegisteredUser(
  body: Record<string, unknown>,
  expectedEmail: string,
  expectedFirstName: string,
  expectedLastName: string,
) {
  // The server should assign an ID to the new user
  expect(body).toHaveProperty('id');
  // Verify the API echoed back the correct data
  expect(body.first_name).toBe(expectedFirstName);
  expect(body.last_name).toBe(expectedLastName);
  expect(body.email).toBe(expectedEmail);
}

// Validates the response body after a successful login.
// The API returns a JWT (JSON Web Token) that we use for authenticated requests.
// JWT is an industry standard for securely transmitting information as a JSON object.
export async function verifyLoginResponse(body: Record<string, unknown>) {
  // access_token: the JWT string (a long encoded string like "eyJhbGciOi...")
  expect(body).toHaveProperty('access_token');
  // token_type: should be "bearer" — the standard way to use JWTs in HTTP headers
  expect(body).toHaveProperty('token_type');
  expect(body.token_type).toBe('bearer');
  // expires_in: how many seconds until the token expires (e.g., 300 = 5 minutes)
  expect(body).toHaveProperty('expires_in');
  // Make sure the token is actually a string and not empty
  expect(typeof body.access_token).toBe('string');
  expect((body.access_token as string).length).toBeGreaterThan(0);
}

// Validates the response from GET /users/me (current user profile).
// This endpoint requires a valid JWT token in the Authorization header.
export async function verifyUserProfile(
  user: Record<string, unknown>,
  expectedEmail: string,
  expectedFirstName: string,
  expectedLastName: string,
) {
  expect(user).toHaveProperty('id');
  expect(user.first_name).toBe(expectedFirstName);
  expect(user.last_name).toBe(expectedLastName);
  expect(user.email).toBe(expectedEmail);
}
