import { test, expect } from '@playwright/test';
import { Actor } from '../src/screenplay/actor/actor';
import { BrowseTheWeb } from '../src/screenplay/abilities/browse_the_web';
import { Login } from '../src/tasks/login.task';
import { LoginError } from '../src/screenplay/questions/login.questions';

test.describe('login negative cases', () => {
  test('valid username, incorrect password shows error', async ({ page }) => {
    const actor = new Actor('Tester').whoCan(BrowseTheWeb.using(page));
    await actor.abilityTo(BrowseTheWeb).page.goto('https://www.saucedemo.com/');
    await Login('standard_user', 'wrong_password').performAs(actor);
    const error = await LoginError().answeredBy(actor);
    expect(error.length).toBeGreaterThan(0);
  });

  test('incorrect username and password shows error', async ({ page }) => {
    const actor = new Actor('Tester').whoCan(BrowseTheWeb.using(page));
    await actor.abilityTo(BrowseTheWeb).page.goto('https://www.saucedemo.com/');
    await Login('bad_user', 'bad_pass').performAs(actor);
    const error = await LoginError().answeredBy(actor);
    expect(error.length).toBeGreaterThan(0);
  });
});
