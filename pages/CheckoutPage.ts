// ============================================================
// CHECKOUT PAGE — Page Object
// ============================================================
// Represents the checkout flow, which has 2 steps:
// Step 1: "Your Information" — fill in first name, last name, postal code → click Continue
// Step 2: "Overview" — review your order summary → click Finish
// After finishing, a confirmation page shows "Thank you for your order!"
// ============================================================

import { type Page, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  // ============================================================
  // LOCATORS — Step 1: Your Information
  // ============================================================

  // The first name text input field
  firstNameInput = () => this.page.locator('[data-test="firstName"]');

  // The last name text input field
  lastNameInput = () => this.page.locator('[data-test="lastName"]');

  // The postal/zip code text input field
  postalCodeInput = () => this.page.locator('[data-test="postalCode"]');

  // The "Continue" button that advances from Step 1 to Step 2
  continueButton = () => this.page.locator('[data-test="continue"]');

  // ============================================================
  // LOCATORS — Step 2: Overview
  // ============================================================

  // The "Finish" button that completes the order
  finishButton = () => this.page.locator('[data-test="finish"]');

  // The "Cancel" button (navigates back without completing the order)
  cancelButton = () => this.page.locator('[data-test="cancel"]');

  // ============================================================
  // LOCATORS — Confirmation Page
  // ============================================================

  // The success header text: "Thank you for your order!"
  completeHeader = () => this.page.locator('[data-test="complete-header"]');

  // The order total price label on the summary page
  summaryTotal = () => this.page.locator('[data-test="total-label"]');

  // Error message (shown if required fields are left empty in Step 1)
  errorMessage = () => this.page.locator('[data-test="error"]');

  constructor(page: Page) {
    this.page = page;
  }

  // ============================================================
  // ACTIONS
  // ============================================================

  // Fill in the checkout form (Step 1) and advance to the overview (Step 2).
  // Three string parameters for the three required fields.
  async fillInformation(firstName: string, lastName: string, postalCode: string) {
    // .fill() clears the input and types the text. This is the recommended way
    // to enter text in Playwright — it's faster and more reliable than .type().
    await this.firstNameInput().fill(firstName);
    await this.lastNameInput().fill(lastName);
    await this.postalCodeInput().fill(postalCode);
    // Click Continue to go to the order overview page
    await this.continueButton().click();
  }

  // Complete the order by clicking the "Finish" button on the overview page (Step 2).
  async finishOrder() {
    await this.finishButton().click();
  }

  // ============================================================
  // VERIFICATIONS
  // ============================================================

  // Verify the order confirmation message is displayed.
  // .toHaveText() does an EXACT text match (the entire text must match).
  async verifyOrderComplete() {
    await expect(this.completeHeader()).toHaveText('Thank you for your order!');
  }
}
