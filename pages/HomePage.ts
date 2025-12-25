/**
 * Home Page Object
 * -----------------
 */

import { type Page, expect } from '@playwright/test';
import { HomeLocators } from '../locators/HomeLocators.js';

export class HomePage {
  constructor(private page: Page) {}

  async verifyUserLoggedIn() {
    await expect(this.page.locator(HomeLocators.userProfile)).toBeVisible();
  }
}
