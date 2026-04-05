import { type Page, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;

  title = () => this.page.locator('[data-test="title"]');
  inventoryList = () => this.page.locator('[data-test="inventory-list"]');
  inventoryItem = (name: string) =>
    this.page.locator('[data-test="inventory-item"]').filter({ hasText: name });
  addToCartButton = (name: string) =>
    this.inventoryItem(name).locator('button').filter({ hasText: 'Add to cart' });
  removeButton = (name: string) =>
    this.inventoryItem(name).locator('button').filter({ hasText: 'Remove' });
  cartBadge = () => this.page.locator('[data-test="shopping-cart-badge"]');
  cartLink = () => this.page.locator('[data-test="shopping-cart-link"]');
  burgerMenuButton = () => this.page.getByRole('button', { name: 'Open Menu' });
  logoutLink = () => this.page.locator('[data-test="logout-sidebar-link"]');

  constructor(page: Page) {
    this.page = page;
  }

  async addToCart(productName: string) {
    await this.addToCartButton(productName).click();
  }

  async removeFromCart(productName: string) {
    await this.removeButton(productName).click();
  }

  async openCart() {
    await this.cartLink().click();
  }

  async logout() {
    await this.burgerMenuButton().click();
    await this.logoutLink().click();
  }

  async verifyPageLoaded() {
    await expect(this.title()).toHaveText('Products');
  }

  async verifyInventoryVisible() {
    await expect(this.inventoryList()).toBeVisible();
  }

  async verifyCartBadge(count: string) {
    await expect(this.cartBadge()).toHaveText(count);
  }

  async verifyCartBadgeNotVisible() {
    await expect(this.cartBadge()).not.toBeVisible();
  }

  async verifyRemoveButtonVisible(productName: string) {
    await expect(this.removeButton(productName)).toBeVisible();
  }

  async verifyAddToCartButtonVisible(productName: string) {
    await expect(this.addToCartButton(productName)).toBeVisible();
  }

  async verifyScreenshot(page: Page) {
    await expect(page).toHaveScreenshot('product-list.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.01,
    });
  }
}
