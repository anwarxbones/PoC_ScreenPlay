import { Actor } from '../screenplay/actor/actor';
import { BrowseTheWeb } from '../screenplay/abilities/browse_the_web';
import { LoginPage } from '../pages/login.page';

export const Login = (username: string, password: string) => ({
  performAs: async (actor: Actor) => {
    const browse = actor.abilityTo(BrowseTheWeb);
    const page = browse.page;
    const login = new LoginPage(page);
    await login.navigate();
    await login.usernameField().fill(username);
    await login.passwordField().fill(password);
    await login.loginButton().click();
  }
});
