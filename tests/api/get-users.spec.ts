// ============================================================
// API TEST: GET /users/me
// ============================================================
// This test verifies that an authenticated user can fetch their own profile.
// It tests the full authentication chain:
//   Register → Login (get JWT token) → GET /users/me (with token)
//
// This is the most complex API test because it chains 3 API calls together.
// Each call depends on the result of the previous one.
// ============================================================

import { test } from '@playwright/test';
import { generateUniqueEmail, registerUserData, loginData } from '../../fixtures/api-data';
import { verifyStatusCode, verifyUserProfile } from '../../fixtures/api-verifiers';

test.describe('GET /users/me', () => {
  test('should return 200 and user data with Authorization header', async ({ request }) => {
    // STEP 1: Prepare test data
    const email = generateUniqueEmail('me');
    // registerUserData() returns default data, but we override first_name and last_name.
    // The second argument { first_name: 'Me', last_name: 'Test' } uses the spread operator
    // inside registerUserData() to replace those specific fields while keeping the rest.
    const data = registerUserData(email, {
      first_name: 'Me',
      last_name: 'Test',
    });

    // STEP 2: Register the user
    await request.post('/users/register', { data });

    // STEP 3: Login to get a JWT access token
    const loginResponse = await request.post('/users/login', {
      data: loginData(email),
    });
    // DESTRUCTURING: '{ access_token }' extracts the access_token property from the response.
    // This is equivalent to:
    //   const body = await loginResponse.json();
    //   const access_token = body.access_token;
    // Destructuring is shorter and cleaner.
    const { access_token } = await loginResponse.json();

    // STEP 4: Fetch the user's profile using the JWT token
    // The Authorization header tells the API who we are.
    // Format: "Bearer <token>" — this is the standard format for JWT authentication.
    // "Bearer" means "I'm bearing (carrying) this token as proof of my identity."
    // Template literal: `Bearer ${access_token}` creates something like:
    //   "Bearer eyJhbGciOiJIUzI1NiIs..."
    const response = await request.get('/users/me', {
      headers: { Authorization: `Bearer ${access_token}` },
    });
    await verifyStatusCode(response, 200);

    // STEP 5: Verify the returned profile matches the user we registered
    const user = await response.json();
    await verifyUserProfile(user, email, 'Me', 'Test');
  });
});
