import { test } from '@playwright/test';
import { generateUniqueEmail, registerUserData } from '../../fixtures/api-data';
import { verifyStatusCode, verifyRegisteredUser } from '../../fixtures/api-verifiers';

test.describe('POST /users/register', () => {
  test('should register a new user and return 201', async ({ request }) => {
    const email = generateUniqueEmail('register');
    const data = registerUserData(email);

    const response = await request.post('/users/register', { data });
    await verifyStatusCode(response, 201);

    const body = await response.json();
    await verifyRegisteredUser(body, email, data.first_name, data.last_name);
  });
});
