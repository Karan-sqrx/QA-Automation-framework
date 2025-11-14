/**
 * @fileoverview timeouts - Centralized timeout configuration values
 * 
 * Purpose:
 * This file centralizes all timeout values used throughout the test framework. By defining
 * timeouts in one place, it's easier to adjust them based on application performance or
 * test requirements. This ensures consistent timeout behavior and makes it simple to
 * update timeouts globally when needed.
 * 
 * Key Features:
 * - Centralized timeout definitions
 * - Organized by timeout type (element, page, action, API)
 * - Easy to adjust for different environments
 * - Consistent timeout usage
 * 
 * Usage:
 * Import and use: const Timeouts = require('./constants/timeouts')
 * Use in waits: await page.waitForSelector(selector, { timeout: Timeouts.elementVisible })
 */

const Timeouts = {
  // Element wait timeouts
  elementVisible: 10000,
  elementHidden: 5000,
  elementClickable: 10000,
  
  // Page load timeouts
  pageLoad: 30000,
  networkIdle: 30000,
  domContentLoaded: 15000,
  
  // Action timeouts
  click: 5000,
  type: 5000,
  navigation: 30000,
  
  // API timeouts
  apiRequest: 30000,
  apiResponse: 30000,
  
  // General timeouts
  short: 2000,
  medium: 5000,
  long: 10000,
  veryLong: 30000,
};

module.exports = Timeouts;

