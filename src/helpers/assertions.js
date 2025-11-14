/**
 * @fileoverview Assertions - Custom assertion helper functions
 * 
 * Purpose:
 * This file provides a collection of custom assertion helper functions that wrap Playwright's
 * expect API with more descriptive and reusable methods. These helpers standardize common
 * assertions across the test suite, making tests more readable and maintainable. They also
 * provide a consistent way to perform assertions with proper error messages.
 * 
 * Key Features:
 * - Element visibility assertions
 * - Text content assertions
 * - URL and navigation assertions
 * - Element state assertions (enabled, disabled, checked)
 * - Attribute and count assertions
 * 
 * Usage:
 * Use instead of raw Playwright assertions for consistency:
 * await Assertions.assertElementVisible(page, selector)
 * await Assertions.assertTextEquals(page, selector, 'Expected Text')
 */

const { expect } = require('@playwright/test');
class Assertions {
  /**
   * Assert element is visible
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   */
  static async assertElementVisible(page, selector) {
    await expect(page.locator(selector)).toBeVisible();
  }

  /**
   * Assert element is hidden
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   */
  static async assertElementHidden(page, selector) {
    await expect(page.locator(selector)).toBeHidden();
  }

  /**
   * Assert element text equals
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   * @param {string} expectedText - Expected text
   */
  static async assertTextEquals(page, selector, expectedText) {
    await expect(page.locator(selector)).toHaveText(expectedText);
  }

  /**
   * Assert element contains text
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   * @param {string} text - Text to check
   */
  static async assertContainsText(page, selector, text) {
    await expect(page.locator(selector)).toContainText(text);
  }

  /**
   * Assert URL contains
   * @param {Object} page - Playwright page object
   * @param {string} url - URL pattern
   */
  static async assertURLContains(page, url) {
    await expect(page).toHaveURL(new RegExp(url));
  }

  /**
   * Assert element is enabled
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   */
  static async assertElementEnabled(page, selector) {
    await expect(page.locator(selector)).toBeEnabled();
  }

  /**
   * Assert element is disabled
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   */
  static async assertElementDisabled(page, selector) {
    await expect(page.locator(selector)).toBeDisabled();
  }

  /**
   * Assert element is checked
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   */
  static async assertElementChecked(page, selector) {
    await expect(page.locator(selector)).toBeChecked();
  }

  /**
   * Assert element is not checked
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   */
  static async assertElementNotChecked(page, selector) {
    await expect(page.locator(selector)).not.toBeChecked();
  }

  /**
   * Assert element has attribute
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   * @param {string} attribute - Attribute name
   * @param {string} value - Expected attribute value
   */
  static async assertHasAttribute(page, selector, attribute, value) {
    await expect(page.locator(selector)).toHaveAttribute(attribute, value);
  }

  /**
   * Assert element count
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   * @param {number} count - Expected count
   */
  static async assertElementCount(page, selector, count) {
    await expect(page.locator(selector)).toHaveCount(count);
  }
}

module.exports = Assertions;

