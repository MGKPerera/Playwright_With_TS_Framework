/**
 * API Test using Playwright
 * --------------------------
 * Requirement: Must contain at least one API test
 */

import { test, expect } from '@playwright/test';

test('API Test - GET Users', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

  expect(response.status()).toBe(200);

  const data = await response.json();

  // JSONPlaceholder returns:
  // { id: 1, name: "...", email: "..." }
  expect(data).toHaveProperty('email');
});
