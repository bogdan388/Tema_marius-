// ============================================================
// API TEST: POST /users/register
// ============================================================
// This test creates a new user account via the API and verifies
// the server responds with 201 (Created) and the correct user data.
// ============================================================

import { test } from '@playwright/test';
// Import data generators from our centralized data file.
// This keeps test data OUT of the spec file for cleanliness and reusability.
import { generateUniqueEmail, registerUserData } from '../../fixtures/api-data';
import { verifyStatusCode, verifyRegisteredUser } from '../../fixtures/api-verifiers';

test.describe('POST /users/register', () => {
  test('should register a new user and return 201', async ({ request }) => {
    // Generate a unique email so this test can run multiple times without
    // getting "email already exists" errors from the API.
    const email = generateUniqueEmail('register');

    // Get the full registration payload from our data file.
    // This returns an object with first_name, last_name, address, etc.
    const data = registerUserData(email);

    // request.post() sends an HTTP POST request.
    // POST is used to CREATE new resources (unlike GET which READS).
    // { data } is shorthand for { data: data } — the request body sent as JSON.
    // Playwright automatically sets the Content-Type header to application/json.
    const response = await request.post('/users/register', { data });

    // HTTP 201 means "Created" — the standard status code for successful resource creation.
    // Different from 200 (OK) which is for general success.
    await verifyStatusCode(response, 201);

    // Verify the response body contains the user we just registered
    const body = await response.json();
    // data.first_name accesses the first_name property from our registration data object
    await verifyRegisteredUser(body, email, data.first_name, data.last_name);
  });
});
