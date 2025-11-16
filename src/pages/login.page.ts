import type { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  usernameField() { return this.page.locator('#user-name'); }
  passwordField() { return this.page.locator('#password'); }
  loginButton() { return this.page.locator('#login-button'); }
}
