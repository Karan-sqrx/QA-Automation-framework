/**
 * @fileoverview WaitHelpers - Wait strategy and timing utilities
 * 
 * Purpose:
 * This file provides utility functions for implementing various wait strategies in tests.
 * It includes methods for waiting on elements, network states, navigation, and custom conditions.
 * These helpers promote best practices by using explicit waits instead of hard-coded sleeps,
 * making tests more reliable and faster.
 * 
 * Key Features:
 * - Element visibility/hidden waits
 * - Network state waits (idle, load)
 * - Navigation and URL waits
 * - Request/response waits
 * - Custom condition waits with retry logic
 * 
 * Usage:
 * Wait for elements: await WaitHelpers.waitForElementVisible(page, selector)
 * Wait for network: await WaitHelpers.waitForNetworkIdle(page)
 * Custom waits: await WaitHelpers.waitForCondition(() => condition(), 5000)
 */

class WaitHelpers {
  /**
   * Wait for specified time
   * @param {number} milliseconds - Time to wait in milliseconds
   * @returns {Promise} Promise that resolves after specified time
   */
  static async wait(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  /**
   * Wait for element to be visible
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   * @param {object} options - Wait options
   */
  static async waitForElementVisible(page, selector, options = {}) {
    await page.waitForSelector(selector, { state: 'visible', ...options });
  }

  /**
   * Wait for element to be hidden
   * @param {Object} page - Playwright page object
   * @param {string} selector - Element selector
   * @param {object} options - Wait options
   */
  static async waitForElementHidden(page, selector, options = {}) {
    await page.waitForSelector(selector, { state: 'hidden', ...options });
  }

  /**
   * Wait for network to be idle
   * @param {Object} page - Playwright page object
   */
  static async waitForNetworkIdle(page) {
    await page.waitForLoadState('networkidle');
  }

  /**
   * Wait for DOM content to be loaded
   * @param {Object} page - Playwright page object
   */
  static async waitForDOMContentLoaded(page) {
    await page.waitForLoadState('domcontentloaded');
  }

  /**
   * Wait for page to be fully loaded
   * @param {Object} page - Playwright page object
   */
  static async waitForPageLoad(page) {
    await page.waitForLoadState('load');
  }

  /**
   * Wait for request
   * @param {Object} page - Playwright page object
   * @param {string|RegExp|Function} url - URL pattern or function
   */
  static async waitForRequest(page, url) {
    await page.waitForRequest(url);
  }

  /**
   * Wait for response
   * @param {Object} page - Playwright page object
   * @param {string|RegExp|Function} url - URL pattern or function
   */
  static async waitForResponse(page, url) {
    await page.waitForResponse(url);
  }

  /**
   * Wait for navigation
   * @param {Object} page - Playwright page object
   * @param {Function} action - Action that triggers navigation
   */
  static async waitForNavigation(page, action) {
    await Promise.all([
      page.waitForNavigation(),
      action()
    ]);
  }

  /**
   * Wait for URL
   * @param {Object} page - Playwright page object
   * @param {string|RegExp} url - URL pattern
   */
  static async waitForURL(page, url) {
    await page.waitForURL(url);
  }

  /**
   * Wait for timeout with retry
   * @param {Function} condition - Condition function that returns boolean
   * @param {number} timeout - Maximum time to wait in milliseconds
   * @param {number} interval - Interval between retries in milliseconds
   * @returns {Promise<boolean>} True if condition met, false if timeout
   */
  static async waitForCondition(condition, timeout = 5000, interval = 100) {
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
      if (await condition()) {
        return true;
      }
      await this.wait(interval);
    }
    
    return false;
  }
}

module.exports = WaitHelpers;

