// PRODUCTS PAGE - Page Object
// This class represents the main products listing page at saucedemo.com.
// After a successful login, you land here. It shows a grid of products
// with "Add to cart" buttons, a shopping cart icon, and a burger menu.

import { type Page, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;

  // LOCATORS (arrow functions — Locator Factory Pattern)
  // Each one finds a specific element on the page.

  // The page title that says "Products"
  title = () => this.page.locator('[data-test="title"]');

  // The container that holds all product cards
  inventoryList = () => this.page.locator('[data-test="inventory-list"]');

  // Finds a specific product card by its name.
  // .filter({ hasText: name }) narrows down to the card that contains the product name.
  inventoryItem = (name: string) =>
    this.page.locator('[data-test="inventory-item"]').filter({ hasText: name });

  // Finds the "Add to cart" button INSIDE a specific product card.
  // We chain: find the product card -> find the button inside it -> filter by text
  addToCartButton = (name: string) =>
    this.inventoryItem(name).locator('button').filter({ hasText: 'Add to cart' });

  // Finds the "Remove" button (appears after adding to cart, replaces "Add to cart")
  removeButton = (name: string) =>
    this.inventoryItem(name).locator('button').filter({ hasText: 'Remove' });

  // The little red badge on the cart icon showing item count (e.g., "1", "2")
  cartBadge = () => this.page.locator('[data-test="shopping-cart-badge"]');

  // The cart icon link in the top right corner
  cartLink = () => this.page.locator('[data-test="shopping-cart-link"]');

  // The hamburger menu button (three lines) in the top left corner
  burgerMenuButton = () => this.page.getByRole('button', { name: 'Open Menu' });

  // The "Logout" link inside the burger menu sidebar
  logoutLink = () => this.page.locator('[data-test="logout-sidebar-link"]');

  constructor(page: Page) {
    this.page = page;
  }

  // ACTIONS

  // Click "Add to cart" for a specific product
  async addToCart(productName: string) {
    await this.addToCartButton(productName).click();
  }

  // Click "Remove" for a specific product (removes it from cart)
  async removeFromCart(productName: string) {
    await this.removeButton(productName).click();
  }

  // Click the cart icon to navigate to the cart page
  async openCart() {
    await this.cartLink().click();
  }

  // Open the burger menu and click "Logout"
  async logout() {
    await this.burgerMenuButton().click(); // Open the sidebar menu
    await this.logoutLink().click(); // Click the logout link
  }

  // VERIFICATIONS

  // Check that we successfully landed on the products page
  async verifyPageLoaded() {
    await expect(this.title()).toHaveText('Products');
  }

  // Check that the product list is visible on the page
  async verifyInventoryVisible() {
    await expect(this.inventoryList()).toBeVisible();
  }

  // Check that the cart badge shows the expected item count
  async verifyCartBadge(count: string) {
    await expect(this.cartBadge()).toHaveText(count);
  }

  // Check that the cart badge is NOT visible (cart is empty)
  async verifyCartBadgeNotVisible() {
    await expect(this.cartBadge()).not.toBeVisible();
  }

  // Check that "Remove" button is showing for a product (meaning it's in the cart)
  async verifyRemoveButtonVisible(productName: string) {
    await expect(this.removeButton(productName)).toBeVisible();
  }

  // Check that "Add to cart" button is showing (meaning product is NOT in the cart)
  async verifyAddToCartButtonVisible(productName: string) {
    await expect(this.addToCartButton(productName)).toBeVisible();
  }

  // Take a full-page screenshot and compare it against the saved baseline image.
  // If the page looks different from the baseline, the test fails and shows a visual diff.
  // maxDiffPixelRatio: 0.01 means up to 1% of pixels can differ (for minor rendering differences)
  async verifyScreenshot(page: Page) {
    await expect(page).toHaveScreenshot('product-list.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.01,
    });
  }
}
