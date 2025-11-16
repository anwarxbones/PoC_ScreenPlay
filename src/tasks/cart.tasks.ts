import { Actor } from '../screenplay/actor/actor';
import { BrowseTheWeb } from '../screenplay/abilities/browse_the_web';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';

export const AddToCart = (itemName: string) => ({
  performAs: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    const inventory = new InventoryPage(page);
    await inventory.addToCartButtonFor(itemName).click();
  }
});

export const RemoveFromCart = (itemName: string) => ({
  performAs: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    const cart = new CartPage(page);
    await cart.removeButtonFor(itemName).click();
  }
});

export const ContinueShopping = () => ({
  performAs: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    const cart = new CartPage(page);
    const cont = cart.continueShopping();
    if (await cont.count() > 0) {
      await cont.click();
    } else {
      // fallback: navigate back to inventory
      await page.goto('https://www.saucedemo.com/inventory.html');
    }
  }
});

export const Logout = () => ({
  performAs: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    const inventory = new InventoryPage(page);
    await inventory.menuButton().click();
    await inventory.logoutLink().click();
  }
});
