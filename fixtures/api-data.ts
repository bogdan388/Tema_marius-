export const generateUniqueEmail = (prefix: string) =>
  `e2e_${prefix}_${Date.now()}_${Math.random().toString(36).slice(2)}@testmail.com`;

export const TEST_PASSWORD = 'SuperStr0ngP@ss2026x!';

export const registerUserData = (email: string, overrides?: Record<string, unknown>) => ({
  first_name: 'Test',
  last_name: 'User',
  address: ['123 Main Street'],
  city: 'New York',
  state: 'NY',
  country: 'US',
  postcode: '10001',
  phone: '1234567890',
  dob: '1990-01-01',
  email,
  password: TEST_PASSWORD,
  ...overrides,
});

export const loginData = (email: string, password = TEST_PASSWORD) => ({
  email,
  password,
});
