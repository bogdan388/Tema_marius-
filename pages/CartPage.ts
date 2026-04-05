import { type Page, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  title = () => this.page.locator('[data-test="title"]');
  cartItem = (name: string) =>
    this.page.locator('[data-test="inventory-item"]').filter({ hasText: name });
  removeButton = (name: string) =>
    this.cartItem(name).locator('button').filter({ hasText: 'Remove' });
  checkoutButton = () => this.page.locator('[data-test="checkout"]');
  continueShoppingButton = () => this.page.locator('[data-test="continue-shopping"]');
  cartList = () => this.page.locator('[data-test="cart-list"]');

  constructor(page: Page) {
    this.page = page;
  }

  async removeItem(productName: string) {
    await this.removeButton(productName).click();
  }

  async checkout() {
    await this.checkoutButton().click();
  }

  async verifyItemVisible(productName: string) {
    await expect(this.cartItem(productName)).toBeVisible();
  }

  async verifyItemNotVisible(productName: string) {
    await expect(this.cartItem(productName)).not.toBeVisible();
  }
}
