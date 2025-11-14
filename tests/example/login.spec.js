/**
 * @fileoverview login.spec.js - Example test suite for login functionality
 * 
 * Purpose:
 * This file contains example test cases for login page functionality, demonstrating
 * authentication testing patterns, form validation, error handling, and test data usage.
 * These tests show how to test user authentication flows, handle different scenarios
 * (valid/invalid credentials), and use the TestData utility for managing test credentials.
 * 
 * Key Features:
 * - Authentication testing patterns
 * - Form validation testing
 * - Error message verification
 * - Test data usage examples
 * - Multiple test scenarios (positive and negative)
 * 
 * Usage:
 * Use this as a reference for creating authentication-related tests. Customize based
 * on your application's login implementation and requirements.
 */

const { test, expect } = require('../src/fixtures/testFixtures');
const LoginPage = require('../src/pages/example/LoginPage');
const TestData = require('../src/utils/TestData');

test.describe('Login Page Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
  });

  test('should load login page successfully', async ({ page, logger }) => {
    logger.step('Navigating to login page');
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    logger.step('Verifying page is loaded');
    const isLoaded = await loginPage.isPageLoaded();
    expect(isLoaded).toBe(true);
  });

  test('should display login form elements', async ({ page, logger }) => {
    logger.step('Navigating to login page');
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    logger.step('Verifying username input is visible');
    const usernameVisible = await loginPage.isVisible(loginPage.selectors.usernameInput);
    expect(usernameVisible).toBe(true);

    logger.step('Verifying password input is visible');
    const passwordVisible = await loginPage.isVisible(loginPage.selectors.passwordInput);
    expect(passwordVisible).toBe(true);

    logger.step('Verifying login button is visible');
    const loginButtonVisible = await loginPage.isVisible(loginPage.selectors.loginButton);
    expect(loginButtonVisible).toBe(true);
  });

  test('should show error message for invalid credentials', async ({ page, logger }) => {
    logger.step('Navigating to login page');
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    logger.step('Attempting login with invalid credentials');
    await loginPage.login('invalid_user', 'invalid_password');

    logger.step('Verifying error message is displayed');
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBeTruthy();
  });

  test('should login successfully with valid credentials', async ({ page, logger, testData }) => {
    logger.step('Navigating to login page');
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    logger.step('Logging in with valid credentials');
    const username = process.env.USERNAME || 'testuser';
    const password = process.env.PASSWORD || 'testpassword';
    await loginPage.login(username, password);

    logger.step('Verifying successful login');
    // Add assertions based on your application behavior
    // await expect(page).toHaveURL(/.*dashboard/);
  });
});

