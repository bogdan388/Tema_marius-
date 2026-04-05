import { test } from '@playwright/test';
import { generateUniqueEmail, registerUserData, loginData } from '../../fixtures/api-data';
import { verifyStatusCode, verifyLoginResponse } from '../../fixtures/api-verifiers';

test.describe('POST /users/login', () => {
  const email = generateUniqueEmail('login');
  const userData = registerUserData(email);

  test.beforeAll(async ({ request }) => {
    await request.post('/users/register', { data: userData });
  });

  test('should login successfully and return access token', async ({ request }) => {
    const response = await request.post('/users/login', {
      data: loginData(email),
    });
    await verifyStatusCode(response, 200);

    const body = await response.json();
    await verifyLoginResponse(body);
  });
});
