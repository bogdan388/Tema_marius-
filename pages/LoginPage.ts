// ============================================================
// LOGIN PAGE — Page Object
// ============================================================
// This class follows the PAGE OBJECT MODEL (POM) design pattern.
// POM means: one class per page, all selectors and interactions live here.
// Tests NEVER contain raw selectors — they call methods like login() and verifyErrorMessage().
// If the UI changes, you update THIS file — not 20 test files.
// ============================================================

// 'import { type Page, expect }' imports two things from Playwright:
// - 'type Page': a TYPE-ONLY import (used by TypeScript for checking, removed at runtime).
//   Page represents a browser tab — it has methods like .goto(), .locator(), .click(), etc.
// - 'expect': the assertion function used in verify methods.
import { type Page, expect } from '@playwright/test';

// 'export class' makes this class available to import from other files.
// A CLASS is a blueprint for creating objects. Think of it like a cookie cutter:
// the class defines the shape, and each 'new LoginPage(page)' creates a cookie.
export class LoginPage {
  // 'readonly' means this property can be SET in the constructor but never CHANGED after.
  // This prevents accidental reassignment: loginPage.page = somethingElse would cause an error.
  // 'page: Page' — TypeScript annotation saying this property is of type Page.
  readonly page: Page;

  // ============================================================
  // LOCATORS — Arrow Functions (Locator Factory Pattern)
  // ============================================================
  // These are ARROW FUNCTIONS, not regular properties. This is critical.
  //
  // WHY ARROW FUNCTIONS?
  // If we wrote: this.usernameInput = this.page.locator('[data-test="username"]')
  // in the constructor, the locator would be evaluated ONCE at construction time.
  // If the page navigates or the DOM re-renders, the locator becomes "stale" and breaks.
  //
  // Arrow functions re-evaluate EVERY TIME you call them:
  //   this.usernameInput()  ← re-queries the DOM right now
  // This eliminates an entire class of flaky test failures.
  //
  // SELECTOR STRATEGY:
  // We use [data-test="..."] attributes because they are:
  // 1. Added by developers specifically for testing (won't change randomly)
  // 2. Not affected by CSS changes (unlike class selectors)
  // 3. Not affected by text changes (unlike text selectors)

  // () => is an arrow function with no parameters.
  // this.page.locator() finds an element on the page matching the CSS selector.
  // '[data-test="username"]' is a CSS ATTRIBUTE SELECTOR — finds elements with data-test="username".
  usernameInput = () => this.page.locator('[data-test="username"]');

  passwordInput = () => this.page.locator('[data-test="password"]');

  loginButton = () => this.page.locator('[data-test="login-button"]');

  // The error message container that appears when login fails
  errorMessage = () => this.page.locator('[data-test="error"]');

  // '.login_logo' is a CSS CLASS SELECTOR — finds elements with class="login_logo"
  loginLogo = () => this.page.locator('.login_logo');

  // CONSTRUCTOR — runs automatically when you create a new instance with 'new LoginPage(page)'.
  // 'page: Page' is the parameter — the Playwright browser page passed in from the fixture.
  constructor(page: Page) {
    // 'this' refers to the current instance of the class.
    // this.page = page stores the browser page so all methods can use it.
    this.page = page;
  }

  // ============================================================
  // ACTIONS — methods that perform interactions on the page
  // ============================================================

  // 'async' means this function returns a Promise and can use 'await'.
  // We need async because browser operations (goto, click, fill) are asynchronous —
  // they take time to complete (network requests, rendering, etc.).
  // 'await' pauses execution until the operation finishes.
  async goto() {
    // page.goto('/') navigates the browser to the base URL + '/'.
    // Since baseURL is 'https://www.saucedemo.com', this goes to 'https://www.saucedemo.com/'.
    await this.page.goto('/');
  }

  // DEFAULT PARAMETERS: username = 'standard_user' means if you call login() with no arguments,
  // it uses 'standard_user'. If you call login('other_user', 'other_pass'), it uses those instead.
  // This is perfect because most tests use the standard user, but error tests need custom credentials.
  async login(username = 'standard_user', password = 'secret_sauce') {
    // .fill() clears the input field and types the given text into it.
    // It's the recommended way to type in Playwright (better than .type() which types key by key).
    await this.usernameInput().fill(username);
    await this.passwordInput().fill(password);
    // .click() simulates a mouse click on the element.
    await this.loginButton().click();
  }

  // ============================================================
  // VERIFICATIONS — methods that CHECK things on the page
  // ============================================================
  // We wrap expect() calls here so test files NEVER import expect.
  // Tests just call: await loginPage.verifyLoginButtonVisible()
  // This keeps test files human-readable.

  async verifyLoginButtonVisible() {
    // expect(locator).toBeVisible() asserts the element is visible on the page.
    // Playwright auto-retries this assertion until the timeout (10 seconds by default).
    // If the element isn't visible after 10 seconds, the test fails.
    await expect(this.loginButton()).toBeVisible();
  }

  // 'text: string' — the error message text we expect to see.
  async verifyErrorMessage(text: string) {
    // First check the error container is visible at all
    await expect(this.errorMessage()).toBeVisible();
    // Then check it contains the expected text.
    // .toContainText() does a PARTIAL match — the element can have more text,
    // as long as it INCLUDES the string we specified.
    await expect(this.errorMessage()).toContainText(text);
  }
}
