// ============================================================
// API TEST: POST /users/login
// ============================================================
// This test logs in with a registered user and verifies the API
// returns a valid JWT access token.
//
// FLOW: Register user (beforeAll) → Login → Verify token response
// We can't login without registering first, so beforeAll handles that setup.
// ============================================================

import { test } from '@playwright/test';
import { generateUniqueEmail, registerUserData, loginData } from '../../fixtures/api-data';
import { verifyStatusCode, verifyLoginResponse } from '../../fixtures/api-verifiers';

test.describe('POST /users/login', () => {
  // These variables are declared at the describe level so they're shared
  // between beforeAll and the test. Variables declared inside a function
  // are only accessible within that function (this is called "scope").
  const email = generateUniqueEmail('login');
  const userData = registerUserData(email);

  // test.beforeAll() runs ONCE before all tests in this describe block.
  // Use it for expensive setup that doesn't need to repeat for each test.
  // Compare with test.beforeEach() which runs before EACH individual test.
  // 'async ({ request })' — destructures the request fixture, same as in test().
  test.beforeAll(async ({ request }) => {
    // Register a user so we have valid credentials to login with.
    // We don't check the response here — this is setup, not the test.
    await request.post('/users/register', { data: userData });
  });

  test('should login successfully and return access token', async ({ request }) => {
    // Send a POST request to /users/login with email and password.
    // loginData() creates an object like: { email: "...", password: "..." }
    const response = await request.post('/users/login', {
      data: loginData(email),
    });
    // Verify login succeeded (200 OK)
    await verifyStatusCode(response, 200);

    // Parse the response and verify it contains a valid JWT token.
    // JWT = JSON Web Token — an encoded string used for authentication.
    const body = await response.json();
    await verifyLoginResponse(body);
  });
});
