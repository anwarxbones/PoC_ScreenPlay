import type { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  cartItem(name: string) { return this.page.locator(`.cart_item:has-text("${name}")`); }
  removeButtonFor(name: string) { return this.page.locator(`.cart_item:has-text("${name}") button`); }
  continueShopping() { return this.page.locator('[data-test="continue-shopping"]'); }
}
