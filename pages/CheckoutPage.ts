import { type Page, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  firstNameInput = () => this.page.locator('[data-test="firstName"]');
  lastNameInput = () => this.page.locator('[data-test="lastName"]');
  postalCodeInput = () => this.page.locator('[data-test="postalCode"]');
  continueButton = () => this.page.locator('[data-test="continue"]');
  finishButton = () => this.page.locator('[data-test="finish"]');
  cancelButton = () => this.page.locator('[data-test="cancel"]');
  completeHeader = () => this.page.locator('[data-test="complete-header"]');
  summaryTotal = () => this.page.locator('[data-test="total-label"]');
  errorMessage = () => this.page.locator('[data-test="error"]');

  constructor(page: Page) {
    this.page = page;
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput().fill(firstName);
    await this.lastNameInput().fill(lastName);
    await this.postalCodeInput().fill(postalCode);
    await this.continueButton().click();
  }

  async finishOrder() {
    await this.finishButton().click();
  }

  async verifyOrderComplete() {
    await expect(this.completeHeader()).toHaveText('Thank you for your order!');
  }
}
