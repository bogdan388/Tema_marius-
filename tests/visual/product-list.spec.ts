// VISUAL REGRESSION TEST: Product List
// This test takes a screenshot of the product list page and compares it
// against a saved baseline image (product-list-visual-linux.png in the snapshots folder).
//
// HOW IT WORKS:
// 1. First run: Playwright saves the screenshot as the baseline (the "correct" look)
// 2. Future runs: Playwright takes a new screenshot and compares pixel-by-pixel
// 3. If the page looks different (button moved, font changed, image broke), the test FAILS
// 4. Playwright generates a diff image showing exactly what changed
//
// This catches visual bugs that functional tests can't — like CSS regressions,
// broken layouts, or accidentally changed styles.

import { test } from '../../fixtures/base';

test.describe('Visual Testing - Product List', () => {
  test('should match product list visual snapshot', async ({ loginPage, productsPage, page }) => {
    // Login and navigate to the products page
    await loginPage.goto();
    await loginPage.login();

    // Make sure the page is fully loaded before taking the screenshot
    await productsPage.verifyPageLoaded();
    await productsPage.verifyInventoryVisible();

    // Take a full-page screenshot and compare against the baseline
    await productsPage.verifyScreenshot(page);
  });
});
