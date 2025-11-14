/**
 * @fileoverview BrowserWrapper - Browser and context management wrapper
 * 
 * Purpose:
 * This file provides a comprehensive wrapper for managing browser instances, contexts, and pages
 * in Playwright. It abstracts browser launch configuration, context creation, and page management,
 * making it easier to handle multiple browsers, contexts, and pages. This is particularly useful
 * for advanced scenarios like multi-tab testing, browser state management, and custom browser
 * configurations.
 * 
 * Key Features:
 * - Browser launch and configuration (Chromium, Firefox, WebKit)
 * - Context creation and management
 * - Page creation and switching
 * - Cookie and permission management
 * - Viewport and header configuration
 * 
 * Usage:
 * Use this class when you need fine-grained control over browser instances and contexts,
 * or when working with multiple pages/tabs simultaneously.
 */

const { chromium, firefox, webkit } = require('@playwright/test');
class BrowserWrapper {
  constructor() {
    this.browser = null;
    this.context = null;
    this.page = null;
  }

  /**
   * Launch browser
   * @param {string} browserType - Browser type (chromium, firefox, webkit)
   * @param {object} options - Launch options
   * @returns {Promise<Object>} Browser instance
   */
  async launch(browserType = 'chromium', options = {}) {
    const browserMap = {
      chromium,
      firefox,
      webkit
    };

    const browserEngine = browserMap[browserType];
    if (!browserEngine) {
      throw new Error(`Unsupported browser type: ${browserType}`);
    }

    const defaultOptions = {
      headless: process.env.HEADLESS !== 'false',
      slowMo: parseInt(process.env.SLOW_MO) || 0,
      ...options
    };

    this.browser = await browserEngine.launch(defaultOptions);
    return this.browser;
  }

  /**
   * Create browser context
   * @param {object} options - Context options
   * @returns {Promise<Object>} Browser context
   */
  async createContext(options = {}) {
    if (!this.browser) {
      throw new Error('Browser not launched. Call launch() first.');
    }

    const defaultOptions = {
      viewport: { width: 1920, height: 1080 },
      ...options
    };

    this.context = await this.browser.newContext(defaultOptions);
    return this.context;
  }

  /**
   * Create new page
   * @returns {Promise<Object>} Page instance
   */
  async createPage() {
    if (!this.context) {
      await this.createContext();
    }

    this.page = await this.context.newPage();
    return this.page;
  }

  /**
   * Close current page
   */
  async closePage() {
    if (this.page) {
      await this.page.close();
      this.page = null;
    }
  }

  /**
   * Close browser context
   */
  async closeContext() {
    if (this.context) {
      await this.context.close();
      this.context = null;
    }
  }

  /**
   * Close browser
   */
  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  /**
   * Get all pages in context
   * @returns {Promise<Array>} Array of pages
   */
  async getAllPages() {
    if (!this.context) {
      return [];
    }
    return this.context.pages();
  }

  /**
   * Switch to page by index
   * @param {number} index - Page index
   * @returns {Promise<Object>} Page instance
   */
  async switchToPage(index) {
    const pages = await this.getAllPages();
    if (index >= 0 && index < pages.length) {
      this.page = pages[index];
      return this.page;
    }
    throw new Error(`Page index ${index} is out of range`);
  }

  /**
   * Wait for new page
   * @param {Function} action - Action that triggers new page
   * @returns {Promise<Object>} New page instance
   */
  async waitForNewPage(action) {
    if (!this.context) {
      throw new Error('Context not created. Call createContext() first.');
    }

    const [newPage] = await Promise.all([
      this.context.waitForEvent('page'),
      action()
    ]);

    this.page = newPage;
    return newPage;
  }

  /**
   * Set viewport size
   * @param {number} width - Viewport width
   * @param {number} height - Viewport height
   */
  async setViewport(width, height) {
    if (this.context) {
      await this.context.setViewportSize({ width, height });
    }
  }

  /**
   * Add cookies
   * @param {Array} cookies - Array of cookie objects
   */
  async addCookies(cookies) {
    if (this.context) {
      await this.context.addCookies(cookies);
    }
  }

  /**
   * Get cookies
   * @returns {Promise<Array>} Array of cookies
   */
  async getCookies() {
    if (this.context) {
      return await this.context.cookies();
    }
    return [];
  }

  /**
   * Clear cookies
   */
  async clearCookies() {
    if (this.context) {
      await this.context.clearCookies();
    }
  }

  /**
   * Set extra HTTP headers
   * @param {Object} headers - HTTP headers
   */
  async setExtraHTTPHeaders(headers) {
    if (this.context) {
      await this.context.setExtraHTTPHeaders(headers);
    }
  }

  /**
   * Grant permissions
   * @param {Array} permissions - Array of permissions
   */
  async grantPermissions(permissions) {
    if (this.context) {
      await this.context.grantPermissions(permissions);
    }
  }
}

module.exports = BrowserWrapper;

