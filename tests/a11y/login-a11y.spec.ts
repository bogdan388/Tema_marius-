import { test } from '@playwright/test';
import { verifyNoNewAccessibilityViolations } from '../../fixtures/a11y-verifiers';

test.describe('Accessibility - Login Page', () => {
  test('should pass accessibility audit on login page', async ({ page }) => {
    await page.goto('/');
    await verifyNoNewAccessibilityViolations(page);
  });
});
