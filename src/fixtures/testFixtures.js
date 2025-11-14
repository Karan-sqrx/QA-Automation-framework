/**
 * @fileoverview testFixtures - Custom Playwright test fixtures
 * 
 * Purpose:
 * This file extends Playwright's base test fixture with custom fixtures that provide
 * commonly used utilities and pre-configured page objects. Fixtures allow you to inject
 * dependencies into tests, making utilities like logger, test data, and screenshots
 * available automatically. This reduces boilerplate code and ensures consistent setup
 * across all tests.
 * 
 * Key Features:
 * - Custom basePage fixture (BasePage instance)
 * - Logger fixture for test logging
 * - TestData fixture for data management
 * - Screenshot fixture for screenshot utilities
 * - AuthenticatedPage fixture for pre-authenticated tests
 * 
 * Usage:
 * Import and use in tests: const { test } = require('./src/fixtures/testFixtures')
 * Access fixtures: test('name', async ({ logger, testData }) => { ... })
 */

const { test as base } = require('@playwright/test');
const BasePage = require('../wrappers/BasePage');
const ElementWrapper = require('../wrappers/ElementWrapper');
const Logger = require('../utils/Logger');
const TestData = require('../utils/TestData');
const Screenshot = require('../utils/Screenshot');
const test = base.extend({
  // Custom page with BasePage wrapper
  basePage: async ({ page }, use) => {
    const basePage = new BasePage(page);
    await use(basePage);
  },

  // Logger utility
  logger: async ({}, use) => {
    Logger.clear();
    await use(Logger);
  },

  // Test data utility
  testData: async ({}, use) => {
    await use(TestData);
  },

  // Screenshot utility
  screenshot: async ({}, use) => {
    await use(Screenshot);
  },

  // Authenticated page (example)
  authenticatedPage: async ({ page, baseURL }, use) => {
    // Add authentication logic here
    // await page.goto(`${baseURL}/login`);
    // await page.fill('#username', process.env.USERNAME);
    // await page.fill('#password', process.env.PASSWORD);
    // await page.click('#login-button');
    // await page.waitForURL('**/dashboard');
    
    await use(page);
  },
});

module.exports = { test };

