import { test } from '../../fixtures/base';

test.describe('Visual Testing - Product List', () => {
  test('should match product list visual snapshot', async ({ loginPage, productsPage, page }) => {
    await loginPage.goto();
    await loginPage.login();
    await productsPage.verifyPageLoaded();
    await productsPage.verifyInventoryVisible();
    await productsPage.verifyScreenshot(page);
  });
});
