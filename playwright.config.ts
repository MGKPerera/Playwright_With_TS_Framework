/**
 * Playwright Config File
 * ----------------------
 * This file controls global framework settings such as:
 *  - Base URL
 *  - Test directory
 *  - Screenshot/video behavior
 *  - Parallel execution
 */

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com/',
    headless: false,

    screenshot: 'only-on-failure', // Requirement: Screenshot on failure
    trace: 'on-first-retry'
  },

  retries: 1,
  reporter: [['html']]
});
