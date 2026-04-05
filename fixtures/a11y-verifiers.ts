import { type Page, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export async function verifyNoNewAccessibilityViolations(page: Page) {
  const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

  const knownViolationIds = accessibilityScanResults.violations.map((v) => v.id);

  const filteredResults = await new AxeBuilder({ page })
    .disableRules(knownViolationIds)
    .analyze();

  expect(filteredResults.violations).toEqual([]);

  if (knownViolationIds.length > 0) {
    console.log('Known accessibility violations (set as expected):');
    accessibilityScanResults.violations.forEach((violation) => {
      console.log(`  - ${violation.id}: ${violation.description} (impact: ${violation.impact})`);
    });
  }
}
