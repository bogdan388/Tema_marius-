import { type Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  usernameInput = () => this.page.locator('[data-test="username"]');
  passwordInput = () => this.page.locator('[data-test="password"]');
  loginButton = () => this.page.locator('[data-test="login-button"]');
  errorMessage = () => this.page.locator('[data-test="error"]');
  loginLogo = () => this.page.locator('.login_logo');

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username = 'standard_user', password = 'secret_sauce') {
    await this.usernameInput().fill(username);
    await this.passwordInput().fill(password);
    await this.loginButton().click();
  }

  async verifyLoginButtonVisible() {
    await expect(this.loginButton()).toBeVisible();
  }

  async verifyErrorMessage(text: string) {
    await expect(this.errorMessage()).toBeVisible();
    await expect(this.errorMessage()).toContainText(text);
  }
}
