// ============================================================
// API TEST DATA
// ============================================================
// This file contains all the request payloads (data we send to the API).
// We centralize them here so:
// 1. Test files stay clean — they just call generateUniqueEmail() instead of building objects
// 2. If the API changes required fields, we update ONE file, not every test
// 3. Multiple tests can reuse the same data generators
// ============================================================

// 'export' makes this function available to import from other files.
// 'const' means this variable can't be reassigned.
// This is an ARROW FUNCTION: (parameters) => returnValue
// Arrow functions are a shorter way to write functions in JavaScript.
// Regular function: function generateUniqueEmail(prefix) { return ... }
// Arrow function:   const generateUniqueEmail = (prefix) => ...
//
// 'prefix: string' is a TypeScript type annotation — it tells the compiler
// that 'prefix' must be a string. If you pass a number, TypeScript will show an error.
//
// Template literal: `text ${expression}` — the backticks let you embed variables
// inside strings using ${...}. Much cleaner than 'text ' + variable + ' more text'.
//
// Date.now() returns the current time in milliseconds since January 1, 1970.
// Math.random() returns a random decimal between 0 and 1.
// .toString(36) converts the number to base-36 (using 0-9 and a-z), making it shorter.
// .slice(2) removes the "0." prefix from the random number string.
// Together they make a unique string like "e2e_register_1712345678901_k7f3m@testmail.com"
export const generateUniqueEmail = (prefix: string) =>
  `e2e_${prefix}_${Date.now()}_${Math.random().toString(36).slice(2)}@testmail.com`;

// A password constant used across all API tests.
// 'const' variables with UPPER_SNAKE_CASE naming are a convention for constants
// that should never change. TypeScript/JS doesn't enforce this — it's a naming convention.
export const TEST_PASSWORD = 'SuperStr0ngP@ss2026x!';

// This function returns a registration payload (the data we send to POST /users/register).
// 'email: string' — required parameter, must be unique per test.
// 'overrides?: Record<string, unknown>' — optional parameter (the '?' makes it optional).
//   Record<string, unknown> is a TypeScript type meaning "an object with string keys and any values."
//   This lets callers override any field: registerUserData(email, { first_name: 'Custom' })
//
// The function returns an object literal (the stuff between { }).
// '...overrides' is the SPREAD OPERATOR — it "spreads" all properties from 'overrides'
// into this object. If overrides has { first_name: 'Custom' }, it replaces the default
// 'first_name: "Test"' above it. Properties listed later win over earlier ones.
export const registerUserData = (email: string, overrides?: Record<string, unknown>) => ({
  first_name: 'Test',
  last_name: 'User',
  address: ['123 Main Street'], // The API requires address as an array (not a string)
  city: 'New York',
  state: 'NY',
  country: 'US',
  postcode: '10001',
  phone: '1234567890',
  dob: '1990-01-01',
  email, // Shorthand for 'email: email' — when key and variable have the same name
  password: TEST_PASSWORD,
  ...overrides, // Spread operator: merge/override with any custom fields passed in
});

// Creates a login payload. The password parameter has a DEFAULT VALUE (= TEST_PASSWORD).
// If you call loginData('test@email.com'), it uses TEST_PASSWORD.
// If you call loginData('test@email.com', 'customPass'), it uses 'customPass'.
export const loginData = (email: string, password = TEST_PASSWORD) => ({
  email,
  password,
});
