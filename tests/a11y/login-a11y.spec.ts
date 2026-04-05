// ACCESSIBILITY (A11Y) TEST: Login Page
// This test checks if the login page follows accessibility standards (WCAG).
// Accessibility means making sure the website works for everyone, including people who:
// - Use screen readers (blind/low vision users)
// - Navigate with keyboard only (no mouse)
// - Have color blindness
// - Have motor disabilities
//
// We use axe-core (the industry standard a11y testing engine) to automatically
// scan the page and find violations.

// We import from @playwright/test directly (no custom fixtures needed, just a browser page)
import { test } from '@playwright/test';

// Import our verification function that handles the a11y scan logic
import { verifyNoNewAccessibilityViolations } from '../../fixtures/a11y-verifiers';

test.describe('Accessibility - Login Page', () => {
  test('should pass accessibility audit on login page', async ({ page }) => {
    // Navigate to the login page
    await page.goto('/');

    // Run the accessibility audit.
    // This scans the entire page for WCAG violations and:
    // 1. Collects all known violations
    // 2. Sets them as "expected" so the test passes
    // 3. Logs them to the console for documentation
    // 4. Fails ONLY if new/unknown violations appear
    await verifyNoNewAccessibilityViolations(page);
  });
});
