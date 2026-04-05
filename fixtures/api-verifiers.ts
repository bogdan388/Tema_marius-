import { expect, type APIResponse } from '@playwright/test';

export async function verifyStatusCode(response: APIResponse, expectedStatus: number) {
  expect(response.status()).toBe(expectedStatus);
}

export async function verifyPaginationSchema(body: Record<string, unknown>) {
  expect(body).toHaveProperty('current_page');
  expect(body).toHaveProperty('data');
  expect(body).toHaveProperty('from');
  expect(body).toHaveProperty('last_page');
  expect(body).toHaveProperty('per_page');
  expect(body).toHaveProperty('to');
  expect(body).toHaveProperty('total');

  expect(typeof body.current_page).toBe('number');
  expect(Array.isArray(body.data)).toBe(true);
  expect((body.data as unknown[]).length).toBeGreaterThan(0);
}

export async function verifyProductSchema(product: Record<string, unknown>) {
  expect(product).toHaveProperty('id');
  expect(product).toHaveProperty('name');
  expect(product).toHaveProperty('description');
  expect(product).toHaveProperty('price');
  expect(product).toHaveProperty('is_location_offer');
  expect(product).toHaveProperty('is_rental');
  expect(product).toHaveProperty('in_stock');
  expect(product).toHaveProperty('product_image');
  expect(product).toHaveProperty('category');
  expect(product).toHaveProperty('brand');

  expect(typeof product.name).toBe('string');
  expect(typeof product.price).toBe('number');
  expect(typeof product.in_stock).toBe('boolean');
}

export async function verifyCategorySchema(category: Record<string, unknown>) {
  expect(category).toHaveProperty('id');
  expect(category).toHaveProperty('name');
  expect(category).toHaveProperty('slug');
}

export async function verifyBrandSchema(brand: Record<string, unknown>) {
  expect(brand).toHaveProperty('id');
  expect(brand).toHaveProperty('name');
}

export async function verifyProductMatchesId(product: Record<string, unknown>, expectedId: string) {
  expect(product.id).toBe(expectedId);
}

export async function verifyRegisteredUser(
  body: Record<string, unknown>,
  expectedEmail: string,
  expectedFirstName: string,
  expectedLastName: string,
) {
  expect(body).toHaveProperty('id');
  expect(body.first_name).toBe(expectedFirstName);
  expect(body.last_name).toBe(expectedLastName);
  expect(body.email).toBe(expectedEmail);
}

export async function verifyLoginResponse(body: Record<string, unknown>) {
  expect(body).toHaveProperty('access_token');
  expect(body).toHaveProperty('token_type');
  expect(body.token_type).toBe('bearer');
  expect(body).toHaveProperty('expires_in');
  expect(typeof body.access_token).toBe('string');
  expect((body.access_token as string).length).toBeGreaterThan(0);
}

export async function verifyUserProfile(
  user: Record<string, unknown>,
  expectedEmail: string,
  expectedFirstName: string,
  expectedLastName: string,
) {
  expect(user).toHaveProperty('id');
  expect(user.first_name).toBe(expectedFirstName);
  expect(user.last_name).toBe(expectedLastName);
  expect(user.email).toBe(expectedEmail);
}
