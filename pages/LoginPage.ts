/**
 * Login Page Object
 * ------------------
 * This class contains only Login Page actions.
 */

/**
 * Login Page Object
 * ------------------
 * This class contains only Login Page actions.
 */
import type { Page, expect } from '@playwright/test';
import { LoginLocators } from '../locators/LoginLocators.js';

export class LoginPage {
  constructor(private page: Page) {}

  async login(username: string, password: string) {
    await this.page.fill(LoginLocators.usernameField, username);
    await this.page.fill(LoginLocators.passwordField, password);
    await this.page.click(LoginLocators.loginBtn);
  }
}
