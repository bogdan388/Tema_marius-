// ============================================================
// ACCESSIBILITY (A11Y) TEST: Login Page
// ============================================================
// This test checks if the login page follows accessibility standards (WCAG).
//
// WHAT IS ACCESSIBILITY (A11Y)?
// Making websites work for everyone, including people who:
// - Use SCREEN READERS (software that reads the page aloud for blind users)
// - Navigate with KEYBOARD ONLY (Tab/Enter instead of a mouse)
// - Have COLOR BLINDNESS (need sufficient contrast)
// - Have MOTOR DISABILITIES (need large click targets)
//
// WCAG = Web Content Accessibility Guidelines — the international standard.
// Many countries legally require WCAG compliance for public websites.
//
// We use axe-core (the industry-standard a11y engine by Deque) to automatically
// scan the page and find violations.
// ============================================================

// We import from '@playwright/test' directly because this test doesn't need
// our custom page object fixtures — it just needs a browser page.
import { test } from '@playwright/test';

// Import our verification function from the a11y-verifiers file.
// This function handles the scanning logic and known violation management.
import { verifyNoNewAccessibilityViolations } from '../../fixtures/a11y-verifiers';

test.describe('Accessibility - Login Page', () => {
  // '{ page }' destructures the built-in Playwright 'page' fixture.
  // 'page' is a browser tab that we can navigate and interact with.
  test('should pass accessibility audit on login page', async ({ page }) => {
    // Navigate to the login page
    // page.goto('/') goes to the baseURL defined in playwright.config.ts
    await page.goto('/');

    // Run the full accessibility audit on this page.
    // This function (defined in a11y-verifiers.ts):
    // 1. Scans the page for ALL accessibility violations
    // 2. Marks found violations as "known" (expected) so the test passes
    // 3. Logs the known violations to the console for documentation
    // 4. Fails ONLY if new violations appear that weren't there before
    await verifyNoNewAccessibilityViolations(page);
  });
});
