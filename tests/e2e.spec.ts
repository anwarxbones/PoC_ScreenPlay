import { test, expect } from '@playwright/test';
import { Actor } from '../src/screenplay/actor/actor';
import { BrowseTheWeb } from '../src/screenplay/abilities/browse_the_web';
import { Login } from '../src/tasks/login.task';
import { AddToCart, RemoveFromCart, ContinueShopping } from '../src/tasks/cart.tasks';
import { Logout } from '../src/tasks/logout.task';
import { IsItemInCart } from '../src/screenplay/questions/cart.questions';

test('screenplay: login, add item, remove, continue and logout', async ({ page }, testInfo) => {
  const actor = new Actor('Eddie').whoCan(BrowseTheWeb.using(page));

  await actor.abilityTo(BrowseTheWeb).page.goto('https://www.saucedemo.com/');

  await Login('standard_user', 'secret_sauce').performAs(actor);
  // screenshot after login
  const afterLogin = await page.screenshot();
  await testInfo.attach('after-login.png', { body: afterLogin, contentType: 'image/png' });

  await AddToCart('Sauce Labs Backpack').performAs(actor);
  // screenshot after adding to cart
  const afterAdd = await page.screenshot();
  await testInfo.attach('after-add-to-cart.png', { body: afterAdd, contentType: 'image/png' });

  // go to cart
  await actor.abilityTo(BrowseTheWeb).page.locator('.shopping_cart_link').click();
  const inCartBefore = await page.screenshot();
  await testInfo.attach('cart-view.png', { body: inCartBefore, contentType: 'image/png' });

  // assert item is in cart
  const inCart = await IsItemInCart('Sauce Labs Backpack').answeredBy(actor);
  expect(inCart).toBeTruthy();

  // remove
  await RemoveFromCart('Sauce Labs Backpack').performAs(actor);
  const afterRemove = await page.screenshot();
  await testInfo.attach('after-remove.png', { body: afterRemove, contentType: 'image/png' });

  // continue shopping
  await ContinueShopping().performAs(actor);
  const afterContinue = await page.screenshot();
  await testInfo.attach('after-continue-shopping.png', { body: afterContinue, contentType: 'image/png' });

  // logout
  await Logout().performAs(actor);
  const afterLogout = await page.screenshot();
  await testInfo.attach('after-logout.png', { body: afterLogout, contentType: 'image/png' });
});
