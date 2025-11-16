import type { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  itemLink(name: string) {
    return this.page.locator(`.inventory_item:has-text("${name}") .inventory_item_name`);
  }

  addToCartButtonFor(name: string) {
    return this.page.locator(`.inventory_item:has-text("${name}") button`);
  }

  menuButton() { return this.page.locator('#react-burger-menu-btn'); }
  logoutLink() { return this.page.locator('#logout_sidebar_link'); }
}
