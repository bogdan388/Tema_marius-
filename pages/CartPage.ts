// CART PAGE - Page Object
// This class represents the shopping cart page.
// You get here by clicking the cart icon on the products page.
// It shows the items you've added to your cart with options to remove them
// or proceed to checkout.

import { type Page, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  // LOCATORS

  // The page title (should say "Your Cart")
  title = () => this.page.locator('[data-test="title"]');

  // Finds a specific item in the cart by its product name.
  // Uses .filter({ hasText: name }) to match the right product.
  cartItem = (name: string) =>
    this.page.locator('[data-test="inventory-item"]').filter({ hasText: name });

  // Finds the "Remove" button inside a specific cart item
  removeButton = (name: string) =>
    this.cartItem(name).locator('button').filter({ hasText: 'Remove' });

  // The "Checkout" button at the bottom of the cart
  checkoutButton = () => this.page.locator('[data-test="checkout"]');

  // The "Continue Shopping" button (goes back to products page)
  continueShoppingButton = () => this.page.locator('[data-test="continue-shopping"]');

  // The container that holds all cart items
  cartList = () => this.page.locator('[data-test="cart-list"]');

  constructor(page: Page) {
    this.page = page;
  }

  // ACTIONS

  // Remove a specific product from the cart
  async removeItem(productName: string) {
    await this.removeButton(productName).click();
  }

  // Click the "Checkout" button to start the checkout process
  async checkout() {
    await this.checkoutButton().click();
  }

  // VERIFICATIONS

  // Check that a specific product IS showing in the cart
  async verifyItemVisible(productName: string) {
    await expect(this.cartItem(productName)).toBeVisible();
  }

  // Check that a specific product is NOT in the cart (after removing it)
  async verifyItemNotVisible(productName: string) {
    await expect(this.cartItem(productName)).not.toBeVisible();
  }
}
