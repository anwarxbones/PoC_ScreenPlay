import { test, expect } from '@playwright/test';
import { Actor } from '../src/screenplay/actor/actor';
import { BrowseTheWeb } from '../src/screenplay/abilities/browse_the_web';
import { Login } from '../src/tasks/login.task';
import { AddToCart } from '../src/tasks/cart.tasks';
import { GoToCart, Checkout, FillCheckoutInfo, CancelCheckout, FinishCheckout } from '../src/tasks/checkout.tasks';
import { OrderCompleteMessage, PageHeader } from '../src/screenplay/questions/checkout.questions';
import { Logout } from '../src/tasks/logout.task';

test.describe('checkout flow', () => {
  test('add item, checkout, cancel then continue, finish and confirm order', async ({ page }) => {
    const actor = new Actor('Buyer').whoCan(BrowseTheWeb.using(page));
    await actor.abilityTo(BrowseTheWeb).page.goto('https://www.saucedemo.com/');
    await Login('standard_user', 'secret_sauce').performAs(actor);
    await AddToCart('Sauce Labs Backpack').performAs(actor);
    await GoToCart().performAs(actor);

    // start checkout and then cancel
    await Checkout().performAs(actor);
    await CancelCheckout().performAs(actor);

    // start checkout again, fill details and finish
    await Checkout().performAs(actor);
    await FillCheckoutInfo('John', 'Doe', '75082').performAs(actor);
    await FinishCheckout().performAs(actor);

  const msg = await OrderCompleteMessage().answeredBy(actor);
  expect(msg).toBe('Thank you for your order!');

    // back home
    await actor.abilityTo(BrowseTheWeb).page.locator('[data-test="back-to-products"]').click();
    const header = await PageHeader().answeredBy(actor);
    expect(header).toBe('Swag Labs');

    // logout
    await Logout().performAs(actor);
  });
});
