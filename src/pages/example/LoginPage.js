/**
 * @fileoverview LoginPage - Example page object implementation for login page
 * 
 * Purpose:
 * This file provides an example page object for a login page, demonstrating common authentication
 * patterns and form handling. It shows how to handle form inputs, submit actions, error messages,
 * and navigation flows. This serves as a template for creating authentication-related page objects.
 * 
 * Key Features:
 * - Login form interaction methods
 * - Credential input handling
 * - Error and success message handling
 * - Remember me functionality
 * - Navigation to related pages (forgot password)
 * 
 * Usage:
 * Use this as a reference for creating authentication page objects. Customize selectors and
 * methods based on your application's login implementation.
 */

const BasePageObject = require('../BasePageObject');
class LoginPage extends BasePageObject {
  constructor(page) {
    super(page);
    
    // Page selectors
    this.selectors = {
      usernameInput: '#username',
      passwordInput: '#password',
      loginButton: '#login-button',
      rememberMeCheckbox: '#remember-me',
      forgotPasswordLink: 'a[href="/forgot-password"]',
      errorMessage: '.error-message',
      successMessage: '.success-message'
    };
  }

  /**
   * Navigate to login page
   */
  async navigate() {
    await super.navigate('/login');
    await this.waitForPageLoaded();
  }

  /**
   * Wait for page to be loaded
   */
  async waitForPageLoaded() {
    await this.waitForElement(this.selectors.usernameInput);
  }

  /**
   * Verify page is loaded
   * @returns {Promise<boolean>} True if page is loaded
   */
  async isPageLoaded() {
    return await this.isVisible(this.selectors.usernameInput);
  }

  /**
   * Login with credentials
   * @param {string} username - Username
   * @param {string} password - Password
   * @param {boolean} rememberMe - Remember me option
   */
  async login(username, password, rememberMe = false) {
    await this.fill(this.selectors.usernameInput, username);
    await this.fill(this.selectors.passwordInput, password);
    
    if (rememberMe) {
      await this.check(this.selectors.rememberMeCheckbox);
    }
    
    await this.click(this.selectors.loginButton);
  }

  /**
   * Get error message
   * @returns {Promise<string>} Error message text
   */
  async getErrorMessage() {
    if (await this.isVisible(this.selectors.errorMessage)) {
      return await this.getText(this.selectors.errorMessage);
    }
    return null;
  }

  /**
   * Get success message
   * @returns {Promise<string>} Success message text
   */
  async getSuccessMessage() {
    if (await this.isVisible(this.selectors.successMessage)) {
      return await this.getText(this.selectors.successMessage);
    }
    return null;
  }

  /**
   * Click forgot password link
   */
  async clickForgotPasswordLink() {
    await this.click(this.selectors.forgotPasswordLink);
  }
}

module.exports = LoginPage;

