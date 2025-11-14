/**
 * @fileoverview HomePage - Example page object implementation for home page
 * 
 * Purpose:
 * This file serves as an example implementation of the Page Object Model pattern. It demonstrates
 * how to create a page object by extending BasePageObject, defining page-specific selectors,
 * and implementing page-specific methods. This example can be used as a template for creating
 * other page objects in the framework.
 * 
 * Key Features:
 * - Demonstrates Page Object Model best practices
 * - Shows selector organization
 * - Implements page-specific navigation and interaction methods
 * - Provides reusable methods for home page operations
 * 
 * Usage:
 * Use this as a reference when creating new page objects. Replace selectors and methods
 * with your application-specific implementations.
 */

const BasePageObject = require('../BasePageObject');
class HomePage extends BasePageObject {
  constructor(page) {
    super(page);
    
    // Page selectors
    this.selectors = {
      header: 'header',
      navigation: 'nav',
      searchInput: '#search-input',
      searchButton: '#search-button',
      loginLink: 'a[href="/login"]',
      signUpLink: 'a[href="/signup"]',
      footer: 'footer'
    };
  }

  /**
   * Navigate to home page
   */
  async navigate() {
    await super.navigate('/');
    await this.waitForPageLoaded();
  }

  /**
   * Wait for page to be loaded
   */
  async waitForPageLoaded() {
    await this.waitForElement(this.selectors.header);
  }

  /**
   * Verify page is loaded
   * @returns {Promise<boolean>} True if page is loaded
   */
  async isPageLoaded() {
    return await this.isVisible(this.selectors.header);
  }

  /**
   * Search for a term
   * @param {string} searchTerm - Term to search for
   */
  async search(searchTerm) {
    await this.fill(this.selectors.searchInput, searchTerm);
    await this.click(this.selectors.searchButton);
  }

  /**
   * Click login link
   */
  async clickLoginLink() {
    await this.click(this.selectors.loginLink);
  }

  /**
   * Click sign up link
   */
  async clickSignUpLink() {
    await this.click(this.selectors.signUpLink);
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getPageTitle() {
    return await this.getTitle();
  }
}

module.exports = HomePage;

