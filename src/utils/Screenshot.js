/**
 * @fileoverview Screenshot - Screenshot capture and management utility
 * 
 * Purpose:
 * This file provides utilities for taking and managing screenshots during test execution.
 * It handles screenshot naming conventions, directory management, and provides methods for
 * both full-page and element-specific screenshots. Screenshots are essential for debugging
 * test failures and documenting test execution.
 * 
 * Key Features:
 * - Automatic screenshot naming with timestamps
 * - Full-page and element-specific screenshots
 * - Screenshot directory management
 * - Cleanup of old screenshots
 * - Configurable screenshot options
 * 
 * Usage:
 * Take screenshots: await Screenshot.takeScreenshot(page, 'test-name', 'suffix')
 * Element screenshots: await Screenshot.takeElementScreenshot(locator, 'test-name')
 */

const fs = require('fs');
const path = require('path');
class Screenshot {
  constructor() {
    this.screenshotDir = path.join(process.cwd(), 'screenshots');
    this.ensureScreenshotDirectory();
  }

  /**
   * Ensure screenshot directory exists
   */
  ensureScreenshotDirectory() {
    if (!fs.existsSync(this.screenshotDir)) {
      fs.mkdirSync(this.screenshotDir, { recursive: true });
    }
  }

  /**
   * Generate screenshot filename
   * @param {string} testName - Test name
   * @param {string} suffix - Filename suffix
   * @returns {string} Screenshot filename
   */
  generateFilename(testName, suffix = '') {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const sanitizedTestName = testName.replace(/[^a-zA-Z0-9]/g, '_');
    const suffixPart = suffix ? `_${suffix}` : '';
    return `${sanitizedTestName}${suffixPart}_${timestamp}.png`;
  }

  /**
   * Take screenshot
   * @param {Object} page - Playwright page object
   * @param {string} testName - Test name
   * @param {string} suffix - Filename suffix
   * @param {object} options - Screenshot options
   * @returns {Promise<string>} Screenshot file path
   */
  async takeScreenshot(page, testName, suffix = '', options = {}) {
    const filename = this.generateFilename(testName, suffix);
    const filePath = path.join(this.screenshotDir, filename);
    
    const defaultOptions = {
      path: filePath,
      fullPage: true,
      ...options
    };

    await page.screenshot(defaultOptions);
    return filePath;
  }

  /**
   * Take element screenshot
   * @param {Object} locator - Playwright locator
   * @param {string} testName - Test name
   * @param {string} suffix - Filename suffix
   * @param {object} options - Screenshot options
   * @returns {Promise<string>} Screenshot file path
   */
  async takeElementScreenshot(locator, testName, suffix = '', options = {}) {
    const filename = this.generateFilename(testName, suffix);
    const filePath = path.join(this.screenshotDir, filename);
    
    const defaultOptions = {
      path: filePath,
      ...options
    };

    await locator.screenshot(defaultOptions);
    return filePath;
  }

  /**
   * Clean old screenshots
   * @param {number} daysOld - Number of days old to delete
   */
  cleanOldScreenshots(daysOld = 7) {
    const files = fs.readdirSync(this.screenshotDir);
    const now = Date.now();
    const daysInMs = daysOld * 24 * 60 * 60 * 1000;

    files.forEach(file => {
      const filePath = path.join(this.screenshotDir, file);
      const stats = fs.statSync(filePath);
      if (now - stats.mtimeMs > daysInMs) {
        fs.unlinkSync(filePath);
      }
    });
  }
}

module.exports = new Screenshot();

