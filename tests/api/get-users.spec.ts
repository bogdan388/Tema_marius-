import { test } from '@playwright/test';
import { generateUniqueEmail, registerUserData, loginData } from '../../fixtures/api-data';
import { verifyStatusCode, verifyUserProfile } from '../../fixtures/api-verifiers';

test.describe('GET /users/me', () => {
  test('should return 200 and user data with Authorization header', async ({ request }) => {
    const email = generateUniqueEmail('me');
    const data = registerUserData(email, {
      first_name: 'Me',
      last_name: 'Test',
    });

    await request.post('/users/register', { data });

    const loginResponse = await request.post('/users/login', {
      data: loginData(email),
    });
    const { access_token } = await loginResponse.json();

    const response = await request.get('/users/me', {
      headers: { Authorization: `Bearer ${access_token}` },
    });
    await verifyStatusCode(response, 200);

    const user = await response.json();
    await verifyUserProfile(user, email, 'Me', 'Test');
  });
});
