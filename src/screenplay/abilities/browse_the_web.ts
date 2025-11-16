import { Ability } from './ability';
import type { Page } from '@playwright/test';

export class BrowseTheWeb implements Ability {
  constructor(public page: Page) {}

  static using(page: Page) {
    return new BrowseTheWeb(page);
  }
}
