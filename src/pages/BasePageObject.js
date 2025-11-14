/**
 * @fileoverview BasePageObject - Foundation class for Page Object Model implementation
 * 
 * Purpose:
 * This file defines the base class for all page objects following the Page Object Model (POM) pattern.
 * It extends BasePage to provide a foundation that all specific page objects should inherit from.
 * This class defines the contract that page objects should follow, including methods for page
 * loading verification. It promotes code reusability and maintainability by centralizing common
 * page object patterns.
 * 
 * Key Features:
 * - Extends BasePage for common page operations
 * - Defines page loading verification methods
 * - Provides structure for page-specific implementations
 * - Enforces consistent page object pattern
 * 
 * Usage:
 * All page objects should extend this class and implement page-specific selectors and methods.
 * Example: class LoginPage extends BasePageObject { ... }
 */

const BasePage = require('../wrappers/BasePage');
class BasePageObject extends BasePage {
  constructor(page) {
    super(page);
  }

  /**
   * Wait for page to be loaded
   * Override this method in child classes
   */
  async waitForPageLoaded() {
    // Override in child classes
  }

  /**
   * Verify page is loaded
   * Override this method in child classes
   * @returns {Promise<boolean>} True if page is loaded
   */
  async isPageLoaded() {
    // Override in child classes
    return true;
  }
}

module.exports = BasePageObject;

