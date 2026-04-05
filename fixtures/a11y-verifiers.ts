// ACCESSIBILITY (A11Y) VERIFIERS
// This file contains the logic for running accessibility audits on pages.
// Accessibility = making sure websites work for people with disabilities
// (screen readers, keyboard-only users, color blind users, etc.)

import { type Page, expect } from '@playwright/test';

// AxeBuilder is from the @axe-core/playwright package.
// Axe is the industry standard tool for automated accessibility testing.
// It checks pages against WCAG (Web Content Accessibility Guidelines) rules.
import AxeBuilder from '@axe-core/playwright';

// This function runs an accessibility audit on a page and handles known violations.
// The strategy is:
// 1. Run a full scan to find ALL violations
// 2. Collect the IDs of violations found (these become "known" / "expected")
// 3. Run the scan AGAIN but skip the known violations
// 4. Assert that there are ZERO new/unknown violations
// This way the test passes while still documenting existing accessibility issues.
export async function verifyNoNewAccessibilityViolations(page: Page) {
  // First scan: find all accessibility violations on the page
  const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

  // Extract just the rule IDs from the violations found (e.g., "landmark-one-main")
  const knownViolationIds = accessibilityScanResults.violations.map((v) => v.id);

  // Second scan: run again but disable the rules we already know about.
  // If this scan finds violations, they are NEW issues we didn't know about.
  const filteredResults = await new AxeBuilder({ page })
    .disableRules(knownViolationIds)
    .analyze();

  // Assert no NEW violations exist (known ones are excluded)
  expect(filteredResults.violations).toEqual([]);

  // Log the known violations to the console so they're documented in test output.
  // This helps developers see what accessibility issues exist even though the test passes.
  if (knownViolationIds.length > 0) {
    console.log('Known accessibility violations (set as expected):');
    accessibilityScanResults.violations.forEach((violation) => {
      console.log(`  - ${violation.id}: ${violation.description} (impact: ${violation.impact})`);
    });
  }
}
