// API VERIFIERS
// This file contains reusable assertion functions for API responses.
// Instead of writing expect() calls directly in test files, we wrap them
// in descriptive functions like verifyProductSchema() or verifyLoginResponse().
// This way:
// 1. Test files read like plain English
// 2. If the API response structure changes, we update ONE file
// 3. The same verification logic is reused across multiple tests

// expect is Playwright's assertion library (like "assert" in other frameworks)
// APIResponse is a TypeScript type for HTTP responses
import { expect, type APIResponse } from '@playwright/test';

// Checks that the HTTP response has the expected status code (200, 201, 404, etc.)
export async function verifyStatusCode(response: APIResponse, expectedStatus: number) {
  expect(response.status()).toBe(expectedStatus);
}

// Validates the pagination structure that the /products endpoint returns.
// The API wraps products in a paginated response with metadata like current_page, total, etc.
// "Schema validation" = checking that the response has the right shape/structure.
export async function verifyPaginationSchema(body: Record<string, unknown>) {
  // Check that all required pagination fields exist
  expect(body).toHaveProperty('current_page');
  expect(body).toHaveProperty('data');
  expect(body).toHaveProperty('from');
  expect(body).toHaveProperty('last_page');
  expect(body).toHaveProperty('per_page');
  expect(body).toHaveProperty('to');
  expect(body).toHaveProperty('total');

  // Check that the fields have the right data types
  expect(typeof body.current_page).toBe('number');
  expect(Array.isArray(body.data)).toBe(true); // 'data' should be an array of products
  expect((body.data as unknown[]).length).toBeGreaterThan(0); // at least one product exists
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

  // Check that specific fields have the correct data type
  expect(typeof product.name).toBe('string');
  expect(typeof product.price).toBe('number');
  expect(typeof product.in_stock).toBe('boolean');
}

// Validates the nested category object inside a product
export async function verifyCategorySchema(category: Record<string, unknown>) {
  expect(category).toHaveProperty('id');
  expect(category).toHaveProperty('name');
  expect(category).toHaveProperty('slug'); // slug = URL-friendly name like "pliers"
}

// Validates the nested brand object inside a product
export async function verifyBrandSchema(brand: Record<string, unknown>) {
  expect(brand).toHaveProperty('id');
  expect(brand).toHaveProperty('name');
}

// Checks that a product's ID matches what we expected
// Used when we fetch a product by ID and want to confirm we got the right one
export async function verifyProductMatchesId(product: Record<string, unknown>, expectedId: string) {
  expect(product.id).toBe(expectedId);
}

// Validates the response after registering a new user.
// Checks that the API created the user with the correct name and email.
export async function verifyRegisteredUser(
  body: Record<string, unknown>,
  expectedEmail: string,
  expectedFirstName: string,
  expectedLastName: string,
) {
  expect(body).toHaveProperty('id'); // Server should assign an ID
  expect(body.first_name).toBe(expectedFirstName);
  expect(body.last_name).toBe(expectedLastName);
  expect(body.email).toBe(expectedEmail);
}

// Validates the response after a successful login.
// The API returns a JWT token that we use for authenticated requests.
export async function verifyLoginResponse(body: Record<string, unknown>) {
  expect(body).toHaveProperty('access_token'); // The JWT token
  expect(body).toHaveProperty('token_type');
  expect(body.token_type).toBe('bearer'); // "Bearer" is the standard token type
  expect(body).toHaveProperty('expires_in'); // How long the token is valid (in seconds)
  expect(typeof body.access_token).toBe('string');
  expect((body.access_token as string).length).toBeGreaterThan(0); // Token isn't empty
}

// Validates the response from GET /users/me (get current user profile).
// This endpoint requires authentication (Bearer token in the header).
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
