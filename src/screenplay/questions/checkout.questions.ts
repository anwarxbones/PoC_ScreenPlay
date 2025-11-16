import { Actor } from '../actor/actor';
import { BrowseTheWeb } from '../abilities/browse_the_web';

export const OrderCompleteMessage = () => ({
  answeredBy: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    const msg = page.locator('.complete-header');
    if (await msg.count() === 0) return '';
    return (await msg.innerText()).trim();
  }
});

export const PageHeader = () => ({
  answeredBy: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    const header = page.locator('.app_logo');
    if (await header.count() === 0) return '';
    return (await header.innerText()).trim();
  }
});
