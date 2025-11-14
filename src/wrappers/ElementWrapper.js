/**
 * @fileoverview ElementWrapper - Enhanced wrapper for Playwright locators
 * 
 * Purpose:
 * This file provides a wrapper class around Playwright locators to add enhanced functionality
 * and a more intuitive API for element interactions. It encapsulates common element operations
 * like clicking, filling, checking visibility, and provides additional helper methods for
 * element manipulation. This abstraction makes element handling more consistent and easier
 * to use throughout the test framework.
 * 
 * Key Features:
 * - Enhanced element interaction methods
 * - Visibility and state checking
 * - Element navigation (parent, child, filtering)
 * - Screenshot capabilities for specific elements
 * - Element collection handling
 * 
 * Usage:
 * Wrap Playwright locators with this class to access enhanced element methods.
 */
class ElementWrapper {
  constructor(locator) {
    this.locator = locator;
  }

  /**
   * Click on the element
   * @param {object} options - Click options
   */
  async click(options = {}) {
    await this.locator.click(options);
  }

  /**
   * Fill input field
   * @param {string} text - Text to fill
   */
  async fill(text) {
    await this.locator.fill(text);
  }

  /**
   * Type text into input field
   * @param {string} text - Text to type
   * @param {object} options - Type options
   */
  async type(text, options = {}) {
    await this.locator.type(text, options);
  }

  /**
   * Get text content
   * @returns {Promise<string>} Text content
   */
  async getText() {
    return await this.locator.textContent();
  }

  /**
   * Get inner text
   * @returns {Promise<string>} Inner text
   */
  async getInnerText() {
    return await this.locator.innerText();
  }

  /**
   * Get attribute value
   * @param {string} attribute - Attribute name
   * @returns {Promise<string|null>} Attribute value
   */
  async getAttribute(attribute) {
    return await this.locator.getAttribute(attribute);
  }

  /**
   * Check if element is visible
   * @returns {Promise<boolean>} Visibility status
   */
  async isVisible() {
    try {
      await this.locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Check if element is enabled
   * @returns {Promise<boolean>} Enabled status
   */
  async isEnabled() {
    return await this.locator.isEnabled();
  }

  /**
   * Check if element is checked
   * @returns {Promise<boolean>} Checked status
   */
  async isChecked() {
    return await this.locator.isChecked();
  }

  /**
   * Hover over element
   */
  async hover() {
    await this.locator.hover();
  }

  /**
   * Double click on element
   */
  async doubleClick() {
    await this.locator.dblclick();
  }

  /**
   * Right click on element
   */
  async rightClick() {
    await this.locator.click({ button: 'right' });
  }

  /**
   * Scroll element into view
   */
  async scrollIntoView() {
    await this.locator.scrollIntoViewIfNeeded();
  }

  /**
   * Wait for element to be visible
   * @param {object} options - Wait options
   */
  async waitForVisible(options = {}) {
    await this.locator.waitFor({ state: 'visible', ...options });
  }

  /**
   * Wait for element to be hidden
   * @param {object} options - Wait options
   */
  async waitForHidden(options = {}) {
    await this.locator.waitFor({ state: 'hidden', ...options });
  }

  /**
   * Get bounding box of element
   * @returns {Promise<Object|null>} Bounding box
   */
  async getBoundingBox() {
    return await this.locator.boundingBox();
  }

  /**
   * Take screenshot of element
   * @param {string} path - Screenshot path
   * @param {object} options - Screenshot options
   */
  async screenshot(path, options = {}) {
    await this.locator.screenshot({ path, ...options });
  }

  /**
   * Get all matching elements
   * @returns {Promise<Array>} Array of ElementWrapper instances
   */
  async getAll() {
    const elements = await this.locator.all();
    return elements.map(element => new ElementWrapper(element));
  }

  /**
   * Get element count
   * @returns {Promise<number>} Count of elements
   */
  async count() {
    return await this.locator.count();
  }

  /**
   * Get element at specific index
   * @param {number} index - Index of element
   * @returns {ElementWrapper} ElementWrapper instance
   */
  nth(index) {
    return new ElementWrapper(this.locator.nth(index));
  }

  /**
   * Filter elements by text
   * @param {string} text - Text to filter by
   * @returns {ElementWrapper} ElementWrapper instance
   */
  filterByText(text) {
    return new ElementWrapper(this.locator.filter({ hasText: text }));
  }

  /**
   * Get parent element
   * @returns {ElementWrapper} ElementWrapper instance
   */
  getParent() {
    return new ElementWrapper(this.locator.locator('..'));
  }

  /**
   * Get child element
   * @param {string} selector - Child selector
   * @returns {ElementWrapper} ElementWrapper instance
   */
  getChild(selector) {
    return new ElementWrapper(this.locator.locator(selector));
  }
}

module.exports = ElementWrapper;

