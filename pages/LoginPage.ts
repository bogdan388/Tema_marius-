// LOGIN PAGE - Page Object
// This class represents the login page at saucedemo.com.
// It follows the PAGE OBJECT MODEL (POM) pattern:
// - All selectors (locators) for this page live HERE, not in test files
// - All interactions (click, fill, etc.) are wrapped in methods
// - All assertions are wrapped in verify*() methods
// If the login page UI changes, you only update THIS file — not every test.

import { type Page, expect } from '@playwright/test';

export class LoginPage {
  // 'readonly' means this property can't be reassigned after construction.
  // 'page' is Playwright's browser page object — it controls the browser tab.
  readonly page: Page;

  // LOCATORS (arrow functions)
  // These are arrow functions, NOT regular properties. This is the LOCATOR FACTORY PATTERN.
  // Why arrow functions? Because they re-evaluate the selector EVERY time you call them.
  // If we used regular properties (assigned in constructor), they would "go stale" after
  // the page navigates or the DOM re-renders, causing flaky test failures.

  // Finds the username input field using the data-test attribute
  // data-test attributes are added by developers specifically for testing
  usernameInput = () => this.page.locator('[data-test="username"]');

  // Finds the password input field
  passwordInput = () => this.page.locator('[data-test="password"]');

  // Finds the "Login" button
  loginButton = () => this.page.locator('[data-test="login-button"]');

  // Finds the error message container (appears when login fails)
  errorMessage = () => this.page.locator('[data-test="error"]');

  // Finds the login logo using a CSS class selector
  loginLogo = () => this.page.locator('.login_logo');

  // Constructor — runs when you create a new LoginPage instance.
  // It receives the Playwright page object so it can interact with the browser.
  constructor(page: Page) {
    this.page = page;
  }

  // ACTIONS — methods that DO things on the page

  // Navigate to the login page (the root URL '/')
  async goto() {
    await this.page.goto('/');
  }

  // Fill in credentials and click login.
  // Default values are provided so you can call login() with no arguments
  // for the happy path, or login('bad_user', 'bad_pass') for error scenarios.
  async login(username = 'standard_user', password = 'secret_sauce') {
    await this.usernameInput().fill(username); // Type the username
    await this.passwordInput().fill(password); // Type the password
    await this.loginButton().click(); // Click the login button
  }

  // VERIFICATIONS — methods that CHECK things on the page
  // We wrap expect() calls in verify methods so test files never import expect

  // Checks that the login button is visible (used to verify we're on the login page)
  async verifyLoginButtonVisible() {
    await expect(this.loginButton()).toBeVisible();
  }

  // Checks that an error message appeared AND contains the expected text
  async verifyErrorMessage(text: string) {
    await expect(this.errorMessage()).toBeVisible(); // First, is it showing?
    await expect(this.errorMessage()).toContainText(text); // Does it say the right thing?
  }
}
