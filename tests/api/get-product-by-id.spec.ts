import { test } from '@playwright/test';
import { verifyStatusCode, verifyProductSchema, verifyProductMatchesId } from '../../fixtures/api-verifiers';

test.describe('GET /products/{id}', () => {
  test('should return 200 and the correct product', async ({ request }) => {
    const listResponse = await request.get('/products');
    const listBody = await listResponse.json();
    const productId = listBody.data[0].id;

    const response = await request.get(`/products/${productId}`);
    await verifyStatusCode(response, 200);

    const product = await response.json();
    await verifyProductMatchesId(product, productId);
    await verifyProductSchema(product);
  });
});
