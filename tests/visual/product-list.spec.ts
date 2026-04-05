// ============================================================
// VISUAL REGRESSION TEST: Product List
// ============================================================
// This test catches VISUAL bugs that functional tests can't detect.
//
// HOW VISUAL TESTING WORKS:
// 1. FIRST RUN: Takes a screenshot and saves it as the "baseline" (the correct look).
//    This baseline is stored in: tests/visual/product-list.spec.ts-snapshots/
//    It MUST be committed to git so everyone compares against the same reference.
//
// 2. FUTURE RUNS: Takes a new screenshot and compares it PIXEL BY PIXEL against the baseline.
//    If the page looks different (button moved, font changed, color changed, image broke),
//    the test FAILS and generates a DIFF IMAGE showing exactly what changed.
//
// WHY DO WE NEED THIS?
// Functional tests check behavior (click button → something happens).
// But they can't catch: broken CSS, wrong font size, misaligned elements,
// wrong colors, missing images, layout shifts. Visual tests catch ALL of these.
// ============================================================

// Import from our custom base.ts to get page object fixtures
import { test } from '../../fixtures/base';

test.describe('Visual Testing - Product List', () => {
  // This test needs 3 things: loginPage (to log in), productsPage (for verify methods),
  // and page (the raw Playwright page, needed for toHaveScreenshot).
  test('should match product list visual snapshot', async ({ loginPage, productsPage, page }) => {
    // Login first (the product list page requires authentication)
    await loginPage.goto();
    await loginPage.login();

    // Wait for the page to fully load before taking the screenshot.
    // If we screenshot too early, we might capture a loading spinner or partial content.
    await productsPage.verifyPageLoaded(); // Title says "Products"
    await productsPage.verifyInventoryVisible(); // Product grid is rendered

    // Take the screenshot and compare against the saved baseline.
    // If the baseline doesn't exist yet (first run), Playwright creates it.
    await productsPage.verifyScreenshot(page);
  });
});
