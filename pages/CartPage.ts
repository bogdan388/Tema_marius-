// ============================================================
// CART PAGE — Page Object
// ============================================================
// Represents the shopping cart page.
// You reach this page by clicking the cart icon on the products page.
// It displays items you've added to the cart, with options to
// remove individual items or proceed to checkout.
// ============================================================

import { type Page, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  // ============================================================
  // LOCATORS
  // ============================================================

  // The page heading (should display "Your Cart")
  title = () => this.page.locator('[data-test="title"]');

  // Finds a specific cart item by product name.
  // The cart reuses the same 'inventory-item' data-test attribute as the products page.
  // .filter({ hasText: name }) narrows results to the item containing the product name.
  cartItem = (name: string) =>
    this.page.locator('[data-test="inventory-item"]').filter({ hasText: name });

  // Finds the "Remove" button inside a specific cart item.
  // .locator('button') searches ONLY within the parent cartItem, not the whole page.
  // .filter({ hasText: 'Remove' }) ensures we get the right button.
  removeButton = (name: string) =>
    this.cartItem(name).locator('button').filter({ hasText: 'Remove' });

  // The green "Checkout" button at the bottom of the cart
  checkoutButton = () => this.page.locator('[data-test="checkout"]');

  // The "Continue Shopping" link that takes you back to the products page
  continueShoppingButton = () => this.page.locator('[data-test="continue-shopping"]');

  // The container that holds all cart items
  cartList = () => this.page.locator('[data-test="cart-list"]');

  constructor(page: Page) {
    this.page = page;
  }

  // ============================================================
  // ACTIONS
  // ============================================================

  // Remove a specific product from the cart by clicking its "Remove" button
  async removeItem(productName: string) {
    await this.removeButton(productName).click();
  }

  // Start the checkout process by clicking the "Checkout" button
  async checkout() {
    await this.checkoutButton().click();
  }

  // ============================================================
  // VERIFICATIONS
  // ============================================================

  // Assert that a specific product IS showing in the cart
  async verifyItemVisible(productName: string) {
    await expect(this.cartItem(productName)).toBeVisible();
  }

  // Assert that a specific product is NOT in the cart anymore.
  // .not inverts the assertion: instead of "must be visible", it becomes "must NOT be visible."
  async verifyItemNotVisible(productName: string) {
    await expect(this.cartItem(productName)).not.toBeVisible();
  }
}
