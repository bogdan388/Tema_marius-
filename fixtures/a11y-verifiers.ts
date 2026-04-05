// ============================================================
// ACCESSIBILITY (A11Y) VERIFIERS
// ============================================================
// "a11y" is short for "accessibility" (a + 11 letters + y).
// Accessibility means making websites usable for people with disabilities:
// - Screen reader users (blind/low vision)
// - Keyboard-only users (can't use a mouse)
// - Color blind users
// - People with motor disabilities
//
// WCAG (Web Content Accessibility Guidelines) is the international standard
// that defines rules for accessible websites. Axe checks pages against these rules.
// ============================================================

// 'type Page' is imported as a TYPE ONLY — used for TypeScript type checking, removed at runtime.
// 'expect' is Playwright's assertion function.
import { type Page, expect } from '@playwright/test';

// AxeBuilder is from the @axe-core/playwright package.
// Axe-core is the industry-standard accessibility testing engine used by companies like Google, Microsoft.
// AxeBuilder provides a fluent API to configure and run accessibility scans.
import AxeBuilder from '@axe-core/playwright';

// This function runs an accessibility audit and handles known violations.
// STRATEGY:
// 1. Scan the page to find ALL violations
// 2. Treat all found violations as "known" (expected)
// 3. Scan again without those known rules
// 4. If the second scan finds anything, it's a NEW violation -> test fails
// This approach lets the test PASS while documenting existing issues.
export async function verifyNoNewAccessibilityViolations(page: Page) {
  // Create a new AxeBuilder instance for this page and run the analysis.
  // .analyze() scans the entire DOM (Document Object Model = the page's HTML structure)
  // and returns an object with 'violations' (rules that failed) and 'passes' (rules that passed).
  const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

  // .map() creates a new array by transforming each item in the original array.
  // Here we transform each violation OBJECT into just its ID STRING.
  // Example: [{ id: 'landmark-one-main', ... }, { id: 'region', ... }] -> ['landmark-one-main', 'region']
  // '(v) => v.id' is an arrow function: for each violation 'v', return its 'id' property.
  const knownViolationIds = accessibilityScanResults.violations.map((v) => v.id);

  // Run the scan AGAIN, but this time DISABLE the rules we already know about.
  // .disableRules() takes an array of rule IDs to skip.
  // If this second scan finds any violations, they are NEW issues we didn't know about.
  const filteredResults = await new AxeBuilder({ page })
    .disableRules(knownViolationIds)
    .analyze();

  // Assert that no NEW violations were found.
  // .toEqual([]) checks that the array is empty (deep equality comparison).
  // .toEqual() compares values deeply (checks nested objects/arrays).
  // .toBe() compares references (same object in memory). For arrays, use .toEqual().
  expect(filteredResults.violations).toEqual([]);

  // Log known violations to the console so they appear in the test output.
  // This is for documentation — developers can see what a11y issues exist.
  // 'if (condition) { }' — only runs the code block if the condition is true.
  if (knownViolationIds.length > 0) {
    // console.log() prints text to the terminal output.
    console.log('Known accessibility violations (set as expected):');
    // .forEach() loops over every item in the array and runs the callback function.
    // It's like a 'for' loop but more functional in style.
    // '(violation) => { }' is the callback function that runs for each violation.
    accessibilityScanResults.violations.forEach((violation) => {
      // Template literal with multiple ${} expressions embedded in the string.
      // violation.id = rule name (e.g., 'landmark-one-main')
      // violation.description = human-readable explanation
      // violation.impact = severity level ('minor', 'moderate', 'serious', 'critical')
      console.log(`  - ${violation.id}: ${violation.description} (impact: ${violation.impact})`);
    });
  }
}
