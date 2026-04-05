// API TEST DATA
// This file contains all the request payloads (data we send to the API).
// We keep them here instead of in test files so that:
// 1. Test files stay clean and readable
// 2. If the API changes its required fields, we update ONE file
// 3. Multiple tests can reuse the same data generators

// Generates a unique email address every time it's called.
// We use Date.now() (milliseconds since 1970) and Math.random() to guarantee uniqueness.
// Without unique emails, the API would reject registration with "email already taken".
export const generateUniqueEmail = (prefix: string) =>
  `e2e_${prefix}_${Date.now()}_${Math.random().toString(36).slice(2)}@testmail.com`;

// A strong password that passes the API's validation rules.
// Stored as a constant so all tests use the same password.
export const TEST_PASSWORD = 'SuperStr0ngP@ss2026x!';

// Generates a complete user registration payload.
// The 'email' parameter is required (must be unique per test).
// The 'overrides' parameter lets you change any field — for example:
//   registerUserData(email, { first_name: 'CustomName' })
// The ...overrides at the end uses the "spread operator" to merge/override fields.
export const registerUserData = (email: string, overrides?: Record<string, unknown>) => ({
  first_name: 'Test',
  last_name: 'User',
  address: ['123 Main Street'], // The API requires address as an array
  city: 'New York',
  state: 'NY',
  country: 'US',
  postcode: '10001',
  phone: '1234567890',
  dob: '1990-01-01',
  email,
  password: TEST_PASSWORD,
  ...overrides, // Any overrides replace the defaults above
});

// Generates a login payload. Uses TEST_PASSWORD by default but you can pass a custom one.
export const loginData = (email: string, password = TEST_PASSWORD) => ({
  email,
  password,
});
