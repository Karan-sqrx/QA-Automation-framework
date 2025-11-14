/**
 * @fileoverview homepage.spec.js - Example test suite for home page
 * 
 * Purpose:
 * This file contains example test cases for the home page, demonstrating how to write
 * tests using the framework's Page Object Model pattern, custom fixtures, and utilities.
 * These tests serve as a reference for writing similar tests for other pages. They show
 * best practices for test organization, assertions, and using the logger utility.
 * 
 * Key Features:
 * - Demonstrates Page Object Model usage
 * - Shows test organization with describe blocks
 * - Uses custom fixtures (logger, basePage)
 * - Example assertions and verifications
 * - Test lifecycle hooks (beforeEach)
 * 
 * Usage:
 * Use this as a template when creating new test files. Customize test cases based on
 * your application's home page functionality.
 */

const { test, expect } = require('../src/fixtures/testFixtures');
const HomePage = require('../src/pages/example/HomePage');

test.describe('Home Page Tests', () => {
  test.beforeEach(async ({ page, basePage }) => {
    // Setup before each test
  });

  test('should load home page successfully', async ({ page, basePage, logger }) => {
    logger.step('Navigating to home page');
    const homePage = new HomePage(page);
    await homePage.navigate();

    logger.step('Verifying page is loaded');
    const isLoaded = await homePage.isPageLoaded();
    expect(isLoaded).toBe(true);

    logger.step('Verifying page title');
    const title = await homePage.getPageTitle();
    expect(title).toBeTruthy();
  });

  test('should display navigation elements', async ({ page, basePage, logger }) => {
    logger.step('Navigating to home page');
    const homePage = new HomePage(page);
    await homePage.navigate();

    logger.step('Verifying header is visible');
    const headerVisible = await homePage.isVisible(homePage.selectors.header);
    expect(headerVisible).toBe(true);

    logger.step('Verifying navigation is visible');
    const navVisible = await homePage.isVisible(homePage.selectors.navigation);
    expect(navVisible).toBe(true);
  });

  test('should navigate to login page', async ({ page, basePage, logger }) => {
    logger.step('Navigating to home page');
    const homePage = new HomePage(page);
    await homePage.navigate();

    logger.step('Clicking login link');
    await homePage.clickLoginLink();

    logger.step('Verifying navigation to login page');
    await expect(page).toHaveURL(/.*login/);
  });
});

