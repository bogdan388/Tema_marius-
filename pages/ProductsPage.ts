// ============================================================
// PRODUCTS PAGE — Page Object
// ============================================================
// Represents the main product listing page at saucedemo.com.
// After successful login, the user lands here.
// It shows a grid of products with "Add to cart" buttons,
// a shopping cart icon with a badge, and a burger menu for logout.
// ============================================================

import { type Page, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;

  // ============================================================
  // LOCATORS
  // ============================================================

  // The page heading that shows "Products"
  title = () => this.page.locator('[data-test="title"]');

  // The container <div> that holds all product cards
  inventoryList = () => this.page.locator('[data-test="inventory-list"]');

  // PARAMETERIZED LOCATOR — takes a product name and finds that specific product card.
  // '(name: string) =>' makes this an arrow function that accepts a parameter.
  // .filter({ hasText: name }) narrows down the results to only elements containing that text.
  // This is called CHAINING — we chain .locator() and .filter() together.
  inventoryItem = (name: string) =>
    this.page.locator('[data-test="inventory-item"]').filter({ hasText: name });

  // Finds the "Add to cart" button INSIDE a specific product card.
  // We first find the product card with inventoryItem(), then look for a button inside it.
  // This is SCOPED LOCATING — we search within a parent element, not the whole page.
  addToCartButton = (name: string) =>
    this.inventoryItem(name).locator('button').filter({ hasText: 'Add to cart' });

  // The "Remove" button that replaces "Add to cart" after adding a product
  removeButton = (name: string) =>
    this.inventoryItem(name).locator('button').filter({ hasText: 'Remove' });

  // The red circle badge on the cart icon showing how many items are in the cart (e.g., "1", "3")
  cartBadge = () => this.page.locator('[data-test="shopping-cart-badge"]');

  // The cart icon itself (clickable, navigates to the cart page)
  cartLink = () => this.page.locator('[data-test="shopping-cart-link"]');

  // getByRole() is a ROLE-BASED SELECTOR — it finds elements by their accessibility role.
  // 'button' matches <button> elements. { name: 'Open Menu' } further filters by accessible name.
  // Role-based selectors are more resilient than CSS selectors because they match
  // how assistive technologies (screen readers) see the page.
  burgerMenuButton = () => this.page.getByRole('button', { name: 'Open Menu' });

  // The "Logout" link in the burger menu sidebar
  logoutLink = () => this.page.locator('[data-test="logout-sidebar-link"]');

  constructor(page: Page) {
    this.page = page;
  }

  // ============================================================
  // ACTIONS
  // ============================================================

  async addToCart(productName: string) {
    await this.addToCartButton(productName).click();
  }

  async removeFromCart(productName: string) {
    await this.removeButton(productName).click();
  }

  async openCart() {
    await this.cartLink().click();
  }

  // Logout requires two clicks: open the burger menu, then click logout.
  async logout() {
    await this.burgerMenuButton().click();
    await this.logoutLink().click();
  }

  // ============================================================
  // VERIFICATIONS
  // ============================================================

  async verifyPageLoaded() {
    // .toHaveText() checks the element's text content matches EXACTLY.
    // Different from .toContainText() which does a partial match.
    await expect(this.title()).toHaveText('Products');
  }

  async verifyInventoryVisible() {
    await expect(this.inventoryList()).toBeVisible();
  }

  // 'count: string' — the expected badge text (e.g., "1", "2").
  // It's a string because .toHaveText() compares text content, not numbers.
  async verifyCartBadge(count: string) {
    await expect(this.cartBadge()).toHaveText(count);
  }

  // .not.toBeVisible() is a NEGATED assertion — checks the element is NOT visible.
  // The cart badge disappears when the cart is empty.
  async verifyCartBadgeNotVisible() {
    await expect(this.cartBadge()).not.toBeVisible();
  }

  async verifyRemoveButtonVisible(productName: string) {
    await expect(this.removeButton(productName)).toBeVisible();
  }

  async verifyAddToCartButtonVisible(productName: string) {
    await expect(this.addToCartButton(productName)).toBeVisible();
  }

  // VISUAL REGRESSION: takes a screenshot and compares it against a saved baseline.
  // 'page: Page' is passed because toHaveScreenshot() works on the Page object, not a locator.
  async verifyScreenshot(page: Page) {
    // .toHaveScreenshot('name.png') takes a screenshot and compares it to the baseline.
    // First run: saves the screenshot as the baseline (creates the snapshots folder).
    // Future runs: compares the new screenshot pixel-by-pixel against the baseline.
    // fullPage: true — captures the entire page, including content below the fold (scrollable area).
    // maxDiffPixelRatio: 0.01 — allows up to 1% of pixels to differ.
    //   This tolerance prevents false failures from minor rendering differences
    //   (anti-aliasing, font rendering) between different machines.
    await expect(page).toHaveScreenshot('product-list.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.01,
    });
  }
}
