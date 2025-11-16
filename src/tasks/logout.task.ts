import { Actor } from '../screenplay/actor/actor';
import { BrowseTheWeb } from '../screenplay/abilities/browse_the_web';
import { InventoryPage } from '../pages/inventory.page';

export const Logout = () => ({
  performAs: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    const inventory = new InventoryPage(page);
    await inventory.menuButton().click();
    await inventory.logoutLink().click();
  }
});
