// API TEST: GET /users/me
// This test verifies that an authenticated user can fetch their own profile.
// The flow is: Register -> Login (get token) -> GET /users/me with the token
// This tests the full authentication chain end-to-end.

import { test } from '@playwright/test';
import { generateUniqueEmail, registerUserData, loginData } from '../../fixtures/api-data';
import { verifyStatusCode, verifyUserProfile } from '../../fixtures/api-verifiers';

test.describe('GET /users/me', () => {
  test('should return 200 and user data with Authorization header', async ({ request }) => {
    // Step 1: Create a unique user
    const email = generateUniqueEmail('me');
    const data = registerUserData(email, {
      first_name: 'Me', // Override the default first_name for this test
      last_name: 'Test',
    });

    // Step 2: Register the user via API
    await request.post('/users/register', { data });

    // Step 3: Login to get a JWT access token
    const loginResponse = await request.post('/users/login', {
      data: loginData(email),
    });
    // Destructure the access_token from the login response
    const { access_token } = await loginResponse.json();

    // Step 4: Use the token to fetch the user's profile
    // The Authorization header tells the API who we are
    // "Bearer" is the token type — it means "I'm bearing (carrying) this token as proof of identity"
    const response = await request.get('/users/me', {
      headers: { Authorization: `Bearer ${access_token}` },
    });
    await verifyStatusCode(response, 200);

    // Step 5: Verify the profile matches the user we registered
    const user = await response.json();
    await verifyUserProfile(user, email, 'Me', 'Test');
  });
});
