/**
 * Home Page Test
 */

import { test } from '../fixtures/customFixture.js';
import { TestData } from '../data/TestData.js';

test('Verify profile is visible after login', async ({ page, loginPage, homePage }) => {
  await page.goto('/');
  await loginPage.login(TestData.username, TestData.password);
  await homePage.verifyUserLoggedIn();
});
