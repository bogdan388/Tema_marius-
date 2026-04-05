// API TEST: POST /users/register
// This test registers a new user via the API and verifies:
// 1. The HTTP status code is 201 (Created)
// 2. The response contains the user's data (id, name, email)

import { test } from '@playwright/test';
// Import data generators from our centralized data file
import { generateUniqueEmail, registerUserData } from '../../fixtures/api-data';
import { verifyStatusCode, verifyRegisteredUser } from '../../fixtures/api-verifiers';

test.describe('POST /users/register', () => {
  test('should register a new user and return 201', async ({ request }) => {
    // Generate a unique email so this test can run multiple times without conflicts
    const email = generateUniqueEmail('register');
    // Get the full registration payload (name, address, phone, etc.)
    const data = registerUserData(email);

    // Send a POST request with the user data in the request body
    const response = await request.post('/users/register', { data });
    // 201 = "Created" — the standard HTTP status for successful resource creation
    await verifyStatusCode(response, 201);

    // Verify the response contains the correct user data
    const body = await response.json();
    await verifyRegisteredUser(body, email, data.first_name, data.last_name);
  });
});
