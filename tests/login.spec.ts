/**
 * Login Test
 * ------------
 * Demonstrates:
 *  - Fixture usage
 *  - Page Objects
 *  - Assertions
 */

import { test } from '../fixtures/customFixture.js';
import { TestData } from '../data/TestData.js';

test('Verify user can login successfully', async ({ page, loginPage, homePage }) => {
  await page.goto('/');
  await loginPage.login(TestData.username, TestData.password);
  await homePage.verifyUserLoggedIn();
});
