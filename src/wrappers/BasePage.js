/**
 * @fileoverview BasePage - Base wrapper class for all page objects
 * 
 * Purpose:
 * This file provides a foundational wrapper class that encapsulates common page interaction
 * methods and utilities. It serves as the base class for all page objects in the framework,
 * providing reusable methods for navigation, element interaction, waiting strategies, and
 * common page operations. This abstraction layer simplifies test writing and ensures
 * consistent behavior across all page objects.
 * 
 * Key Features:
 * - Navigation methods (goto, reload, back, forward)
 * - Element interaction methods (click, fill, type, select)
 * - Element query methods (getText, getAttribute, isVisible)
 * - Wait strategies (waitForElement, waitForNavigation, waitForURL)
 * - Screenshot and utility methods
 * 
 * Usage:
 * All page objects should extend this class to inherit common functionality.
 */

const { expect } = require('@playwright/test');
class BasePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   * @param {string} url - URL to navigate to
   */
  async navigate(url = '') {
    await this.page.goto(url);
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for element to be visible
   * @param {string} selector - Element selector
   * @param {object} options - Wait options
   */
  async waitForElement(selector, options = {}) {
    await this.page.waitForSelector(selector, { state: 'visible', ...options });
  }

  /**
   * Click on an element
   * @param {string} selector - Element selector
   * @param {object} options - Click options
   */
  async click(selector, options = {}) {
    await this.waitForElement(selector);
    await this.page.click(selector, options);
  }

  /**
   * Fill input field
   * @param {string} selector - Element selector
   * @param {string} text - Text to fill
   */
  async fill(selector, text) {
    await this.waitForElement(selector);
    await this.page.fill(selector, text);
  }

  /**
   * Type text into an input field
   * @param {string} selector - Element selector
   * @param {string} text - Text to type
   * @param {object} options - Type options
   */
  async type(selector, text, options = {}) {
    await this.waitForElement(selector);
    await this.page.type(selector, text, options);
  }

  /**
   * Get text content of an element
   * @param {string} selector - Element selector
   * @returns {Promise<string>} Text content
   */
  async getText(selector) {
    await this.waitForElement(selector);
    return await this.page.textContent(selector);
  }

  /**
   * Get attribute value of an element
   * @param {string} selector - Element selector
   * @param {string} attribute - Attribute name
   * @returns {Promise<string|null>} Attribute value
   */
  async getAttribute(selector, attribute) {
    await this.waitForElement(selector);
    return await this.page.getAttribute(selector, attribute);
  }

  /**
   * Check if element is visible
   * @param {string} selector - Element selector
   * @returns {Promise<boolean>} Visibility status
   */
  async isVisible(selector) {
    try {
      await this.page.waitForSelector(selector, { state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Check if element is enabled
   * @param {string} selector - Element selector
   * @returns {Promise<boolean>} Enabled status
   */
  async isEnabled(selector) {
    return await this.page.isEnabled(selector);
  }

  /**
   * Select option from dropdown
   * @param {string} selector - Dropdown selector
   * @param {string} value - Option value to select
   */
  async selectOption(selector, value) {
    await this.waitForElement(selector);
    await this.page.selectOption(selector, value);
  }

  /**
   * Check checkbox or radio button
   * @param {string} selector - Checkbox/radio selector
   */
  async check(selector) {
    await this.waitForElement(selector);
    await this.page.check(selector);
  }

  /**
   * Uncheck checkbox
   * @param {string} selector - Checkbox selector
   */
  async uncheck(selector) {
    await this.waitForElement(selector);
    await this.page.uncheck(selector);
  }

  /**
   * Hover over an element
   * @param {string} selector - Element selector
   */
  async hover(selector) {
    await this.waitForElement(selector);
    await this.page.hover(selector);
  }

  /**
   * Double click on an element
   * @param {string} selector - Element selector
   */
  async doubleClick(selector) {
    await this.waitForElement(selector);
    await this.page.dblclick(selector);
  }

  /**
   * Right click on an element
   * @param {string} selector - Element selector
   */
  async rightClick(selector) {
    await this.waitForElement(selector);
    await this.page.click(selector, { button: 'right' });
  }

  /**
   * Press a key
   * @param {string} key - Key to press
   */
  async pressKey(key) {
    await this.page.keyboard.press(key);
  }

  /**
   * Take screenshot
   * @param {string} name - Screenshot name
   * @param {object} options - Screenshot options
   */
  async takeScreenshot(name, options = {}) {
    await this.page.screenshot({ path: `screenshots/${name}.png`, ...options });
  }

  /**
   * Wait for navigation
   * @param {Function} action - Action that triggers navigation
   */
  async waitForNavigation(action) {
    await Promise.all([
      this.page.waitForNavigation(),
      action()
    ]);
  }

  /**
   * Wait for URL to match pattern
   * @param {string|RegExp} url - URL pattern
   */
  async waitForURL(url) {
    await this.page.waitForURL(url);
  }

  /**
   * Get current URL
   * @returns {Promise<string>} Current URL
   */
  async getCurrentURL() {
    return this.page.url();
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getTitle() {
    return await this.page.title();
  }

  /**
   * Reload the page
   */
  async reload() {
    await this.page.reload();
  }

  /**
   * Go back in browser history
   */
  async goBack() {
    await this.page.goBack();
  }

  /**
   * Go forward in browser history
   */
  async goForward() {
    await this.page.goForward();
  }

  /**
   * Wait for network request to complete
   * @param {string} url - URL pattern to wait for
   */
  async waitForRequest(url) {
    await this.page.waitForRequest(url);
  }

  /**
   * Wait for network response
   * @param {string} url - URL pattern to wait for
   */
  async waitForResponse(url) {
    await this.page.waitForResponse(url);
  }

  /**
   * Execute JavaScript in the page context
   * @param {Function} script - JavaScript function to execute
   * @param {*} args - Arguments to pass to the function
   * @returns {Promise<*>} Result of the script execution
   */
  async executeScript(script, ...args) {
    return await this.page.evaluate(script, ...args);
  }

  /**
   * Scroll to element
   * @param {string} selector - Element selector
   */
  async scrollToElement(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Wait for element to be hidden
   * @param {string} selector - Element selector
   */
  async waitForElementHidden(selector) {
    await this.page.waitForSelector(selector, { state: 'hidden' });
  }

  /**
   * Get all elements matching selector
   * @param {string} selector - Element selector
   * @returns {Promise<Array>} Array of elements
   */
  async getAllElements(selector) {
    return await this.page.locator(selector).all();
  }

  /**
   * Get count of elements
   * @param {string} selector - Element selector
   * @returns {Promise<number>} Count of elements
   */
  async getElementCount(selector) {
    return await this.page.locator(selector).count();
  }
}

module.exports = BasePage;

