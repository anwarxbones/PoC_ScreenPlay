import { Actor } from '../actor/actor';
import { BrowseTheWeb } from '../abilities/browse_the_web';
import { LoginPage } from '../../pages/login.page';

export const LoginError = () => ({
  answeredBy: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    const login = new LoginPage(page);
    const error = page.locator('[data-test="error"]');
    if (await error.count() === 0) return '';
    return (await error.innerText()).trim();
  }
});
