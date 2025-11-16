import { Actor } from '../screenplay/actor/actor';
import { BrowseTheWeb } from '../screenplay/abilities/browse_the_web';
import { CartPage } from '../pages/cart.page';

export const IsItemInCart = (itemName: string) => ({
  answeredBy: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    const cart = new CartPage(page);
    return await cart.cartItem(itemName).count() > 0;
  }
});
