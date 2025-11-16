import { test, expect } from '@playwright/test';
import { Actor } from '../src/screenplay/actor/actor';
import { BrowseTheWeb } from '../src/screenplay/abilities/browse_the_web';
import { Login } from '../src/tasks/login.task';
import { AddToCart } from '../src/tasks/cart.tasks';
import { GoToCart, Checkout, FillCheckoutInfo, CancelCheckout, FinishCheckout } from '../src/tasks/checkout.tasks';
import { ContinueShopping } from '../src/tasks/cart.tasks';
import { OrderCompleteMessage, PageHeader } from '../src/screenplay/questions/checkout.questions';
import { Logout } from '../src/tasks/logout.task';

test.describe('e2e branching flows', () => {
  test('continue shopping branch', async ({ page }) => {
    const actor = new Actor('Brancher').whoCan(BrowseTheWeb.using(page));
    await actor.abilityTo(BrowseTheWeb).page.goto('https://www.saucedemo.com/');
    await Login('standard_user', 'secret_sauce').performAs(actor);
    await AddToCart('Sauce Labs Backpack').performAs(actor);
    await GoToCart().performAs(actor);
    await ContinueShopping().performAs(actor);
    // should be back to inventory page
    const header = await PageHeader().answeredBy(actor);
    expect(header).toBe('Swag Labs');
    await Logout().performAs(actor);
  });

  test('checkout cancel then continue shopping then logout', async ({ page }) => {
    const actor = new Actor('Brancher').whoCan(BrowseTheWeb.using(page));
    await actor.abilityTo(BrowseTheWeb).page.goto('https://www.saucedemo.com/');
    await Login('standard_user', 'secret_sauce').performAs(actor);
    await AddToCart('Sauce Labs Backpack').performAs(actor);
    await GoToCart().performAs(actor);
    await Checkout().performAs(actor);
    await CancelCheckout().performAs(actor);
    // back to cart, continue shopping
    await ContinueShopping().performAs(actor);
    await Logout().performAs(actor);
  });

  test('checkout continue then cancel -> back home and logout', async ({ page }) => {
    const actor = new Actor('Brancher').whoCan(BrowseTheWeb.using(page));
    await actor.abilityTo(BrowseTheWeb).page.goto('https://www.saucedemo.com/');
    await Login('standard_user', 'secret_sauce').performAs(actor);
    await AddToCart('Sauce Labs Backpack').performAs(actor);
    await GoToCart().performAs(actor);
    await Checkout().performAs(actor);
    await FillCheckoutInfo('Jane', 'Doe', '54321').performAs(actor);
    // On overview page, cancel
    await CancelCheckout().performAs(actor);
  // go back to inventory and logout
  await ContinueShopping().performAs(actor);
  await Logout().performAs(actor);
  });

  test('checkout continue then finish -> confirm order, back home, logout', async ({ page }) => {
    const actor = new Actor('Brancher').whoCan(BrowseTheWeb.using(page));
    await actor.abilityTo(BrowseTheWeb).page.goto('https://www.saucedemo.com/');
    await Login('standard_user', 'secret_sauce').performAs(actor);
    await AddToCart('Sauce Labs Backpack').performAs(actor);
    await GoToCart().performAs(actor);
    await Checkout().performAs(actor);
    await FillCheckoutInfo('Alex', 'Smith', '11111').performAs(actor);
    await FinishCheckout().performAs(actor);
    const msg = await OrderCompleteMessage().answeredBy(actor);
    expect(msg).toBe('Thank you for your order!');
    await actor.abilityTo(BrowseTheWeb).page.locator('[data-test="back-to-products"]').click();
    const header = await PageHeader().answeredBy(actor);
    expect(header).toBe('Swag Labs');
    await Logout().performAs(actor);
  });
});
