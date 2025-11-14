/**
 * @fileoverview testHooks - Test lifecycle hooks and event handlers
 * 
 * Purpose:
 * This file provides reusable test hooks for handling test lifecycle events (beforeEach,
 * afterEach, beforeAll, afterAll). These hooks automatically handle common tasks like
 * logging test execution, taking screenshots on failures, and cleanup operations. Using
 * these hooks ensures consistent test setup and teardown across the entire test suite.
 * 
 * Key Features:
 * - Automatic test logging (start, end, duration)
 * - Screenshot capture on test failures
 * - Test suite lifecycle management
 * - Error logging and reporting
 * 
 * Usage:
 * Use in test files: test.beforeEach((testInfo) => TestHooks.beforeEach(testInfo))
 * Or integrate into fixtures for automatic execution
 */

const Logger = require('../utils/Logger');
const Screenshot = require('../utils/Screenshot');
class TestHooks {
  /**
   * Before each test hook
   * @param {Object} testInfo - Test info object
   */
  static async beforeEach(testInfo) {
    Logger.info(`Starting test: ${testInfo.title}`);
    Logger.info(`Test file: ${testInfo.file}`);
  }

  /**
   * After each test hook
   * @param {Object} testInfo - Test info object
   * @param {Object} page - Playwright page object
   */
  static async afterEach(testInfo, page) {
    if (testInfo.status === 'failed') {
      Logger.error(`Test failed: ${testInfo.title}`);
      Logger.error(`Error: ${testInfo.error?.message || 'Unknown error'}`);
      
      // Take screenshot on failure
      if (page) {
        try {
          await Screenshot.takeScreenshot(
            page,
            testInfo.title.replace(/[^a-zA-Z0-9]/g, '_'),
            'failure'
          );
        } catch (error) {
          Logger.error(`Failed to take screenshot: ${error.message}`);
        }
      }
    } else {
      Logger.info(`Test passed: ${testInfo.title}`);
    }
    
    Logger.info(`Test duration: ${testInfo.duration}ms`);
  }

  /**
   * Before all tests hook
   * @param {Object} testInfo - Test info object
   */
  static async beforeAll(testInfo) {
    Logger.info(`Starting test suite: ${testInfo.title || 'Test Suite'}`);
  }

  /**
   * After all tests hook
   * @param {Object} testInfo - Test info object
   */
  static async afterAll(testInfo) {
    Logger.info(`Completed test suite: ${testInfo.title || 'Test Suite'}`);
    Logger.saveToFile();
  }
}

module.exports = TestHooks;

