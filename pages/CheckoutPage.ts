// CHECKOUT PAGE - Page Object
// This class represents the checkout flow (2 steps):
// Step 1: Fill in your information (first name, last name, postal code) -> click Continue
// Step 2: Review your order summary -> click Finish
// After finishing, you see a "Thank you for your order!" confirmation.

import { type Page, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  // LOCATORS — Step 1: Your Information

  // First name input field
  firstNameInput = () => this.page.locator('[data-test="firstName"]');

  // Last name input field
  lastNameInput = () => this.page.locator('[data-test="lastName"]');

  // Postal/zip code input field
  postalCodeInput = () => this.page.locator('[data-test="postalCode"]');

  // "Continue" button (goes from step 1 to step 2)
  continueButton = () => this.page.locator('[data-test="continue"]');

  // LOCATORS — Step 2: Overview

  // "Finish" button (completes the order)
  finishButton = () => this.page.locator('[data-test="finish"]');

  // "Cancel" button (goes back)
  cancelButton = () => this.page.locator('[data-test="cancel"]');

  // LOCATORS — Confirmation

  // The "Thank you for your order!" header shown after completing the order
  completeHeader = () => this.page.locator('[data-test="complete-header"]');

  // The total price label on the summary page
  summaryTotal = () => this.page.locator('[data-test="total-label"]');

  // Error message (appears if you try to continue without filling required fields)
  errorMessage = () => this.page.locator('[data-test="error"]');

  constructor(page: Page) {
    this.page = page;
  }

  // ACTIONS

  // Fill in all three fields and click Continue to go to the order summary.
  // This completes Step 1 of checkout.
  async fillInformation(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput().fill(firstName);
    await this.lastNameInput().fill(lastName);
    await this.postalCodeInput().fill(postalCode);
    await this.continueButton().click();
  }

  // Click the "Finish" button to complete the order (Step 2)
  async finishOrder() {
    await this.finishButton().click();
  }

  // VERIFICATIONS

  // Check that the order confirmation message is displayed
  async verifyOrderComplete() {
    await expect(this.completeHeader()).toHaveText('Thank you for your order!');
  }
}
