/**
 * @fileoverview playwright.config.js - Playwright test framework configuration
 * 
 * Purpose:
 * This file contains the main configuration for the Playwright test framework. It defines
 * test execution settings, browser configurations, timeouts, reporters, and project setups.
 * This configuration file controls how tests are executed, which browsers to test against,
 * and how results are reported. It's the central configuration point for the entire
 * test automation framework.
 * 
 * Key Features:
 * - Test directory and execution settings
 * - Browser and device configurations (Chromium, Firefox, WebKit, Mobile)
 * - Timeout configurations
 * - Reporter configurations (HTML, JSON, Allure)
 * - Global setup and teardown hooks
 * - Environment variable integration
 * - Screenshot and video settings
 * 
 * Usage:
 * Modify this file to adjust test execution behavior, add new browser projects, or
 * configure reporters. Run tests using: npm test
 * 
 * @see https://playwright.dev/docs/test-configuration
 */

const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();
module.exports = defineConfig({
  testDir: './tests',
  
  /* Maximum time one test can run for */
  timeout: 30 * 1000,
  
  /* Test execution timeout */
  expect: {
    timeout: 5000
  },
  
  /* Run tests in files in parallel */
  fullyParallel: true,
  
  /* Fail the build on CI if you accidentally left test.only in the source code */
  forbidOnly: !!process.env.CI,
  
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  
  /* Number of parallel workers
   * - Local: Uses CPU cores (default) for parallel execution
   * - CI: Uses 1 worker (sequential) for stability
   * - Can override: Set WORKERS env variable (e.g., WORKERS=4)
   */
  workers: process.env.WORKERS 
    ? parseInt(process.env.WORKERS) 
    : (process.env.CI ? 1 : undefined),
  
  /* Reporter to use */
  reporter: [
    ['html'],
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['allure-playwright']
  ],
  
  /* Shared settings for all the projects below */
  use: {
    /* Base URL to use in actions like `await page.goto('/')` */
    baseURL: process.env.BASE_URL || 'https://example.com',
    
    /* Headless mode
     * - Default: true (headless - browser not visible)
     * - Set HEADLESS=false to run in headed mode (browser visible)
     * - CI: Always runs headless for stability
     */
    headless: process.env.HEADLESS === 'false' && !process.env.CI,
    
    /* Collect trace when retrying the failed test */
    trace: 'on-first-retry',
    
    /* Screenshot on failure */
    screenshot: 'only-on-failure',
    
    /* Video on failure */
    video: 'retain-on-failure',
    
    /* Action timeout */
    actionTimeout: 10000,
    
    /* Navigation timeout */
    navigationTimeout: 30000,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    /* Mobile viewports */
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],

  /* Global setup and teardown */
  globalSetup: require('./global-setup'),
  globalTeardown: require('./global-teardown'),

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

