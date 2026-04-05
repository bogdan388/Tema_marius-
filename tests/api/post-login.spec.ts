// API TEST: POST /users/login
// This test logs in with a registered user and verifies:
// 1. The HTTP status code is 200
// 2. The response contains a valid JWT access token
//
// The test uses beforeAll to register a user first (you can't login without registering).

import { test } from '@playwright/test';
import { generateUniqueEmail, registerUserData, loginData } from '../../fixtures/api-data';
import { verifyStatusCode, verifyLoginResponse } from '../../fixtures/api-verifiers';

test.describe('POST /users/login', () => {
  // Create a unique email and user data that will be shared across all tests in this block
  const email = generateUniqueEmail('login');
  const userData = registerUserData(email);

  // beforeAll runs ONCE before all tests in this describe block.
  // We use it to register a user that we'll login with in the test.
  test.beforeAll(async ({ request }) => {
    await request.post('/users/register', { data: userData });
  });

  test('should login successfully and return access token', async ({ request }) => {
    // Send login request with email and password
    const response = await request.post('/users/login', {
      data: loginData(email), // loginData() creates { email, password } object
    });
    await verifyStatusCode(response, 200);

    // Verify the response contains a valid JWT token
    const body = await response.json();
    await verifyLoginResponse(body); // Checks access_token, token_type, expires_in
  });
});
