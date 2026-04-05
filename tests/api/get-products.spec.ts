import { test } from '@playwright/test';
import {
  verifyStatusCode,
  verifyPaginationSchema,
  verifyProductSchema,
  verifyCategorySchema,
  verifyBrandSchema,
} from '../../fixtures/api-verifiers';

test.describe('GET /products', () => {
  test('should return 200 and match response schema', async ({ request }) => {
    const response = await request.get('/products');
    await verifyStatusCode(response, 200);

    const body = await response.json();
    await verifyPaginationSchema(body);

    const product = body.data[0];
    await verifyProductSchema(product);
    await verifyCategorySchema(product.category);
    await verifyBrandSchema(product.brand);
  });
});
