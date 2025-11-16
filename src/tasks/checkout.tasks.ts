import { Actor } from '../screenplay/actor/actor';
import { BrowseTheWeb } from '../screenplay/abilities/browse_the_web';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';

export const GoToCart = () => ({
  performAs: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    await page.locator('.shopping_cart_link').click();
  }
});

export const Checkout = () => ({
  performAs: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    await page.locator('[data-test="checkout"]').click();
  }
});

export const FillCheckoutInfo = (firstName: string, lastName: string, postalCode: string) => ({
  performAs: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    await page.locator('[data-test="firstName"]').fill(firstName);
    await page.locator('[data-test="lastName"]').fill(lastName);
    await page.locator('[data-test="postalCode"]').fill(postalCode);
    await page.locator('[data-test="continue"]').click();
  }
});

export const CancelCheckout = () => ({
  performAs: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    await page.locator('[data-test="cancel"]').click();
  }
});

export const FinishCheckout = () => ({
  performAs: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    await page.locator('[data-test="finish"]').click();
  }
});
