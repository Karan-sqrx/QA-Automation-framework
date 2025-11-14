/**
 * @fileoverview urls - Application URL constants and routing
 * 
 * Purpose:
 * This file centralizes all application URLs and routes in one place. It constructs URLs
 * based on the base URL from environment variables, making it easy to switch between
 * environments (dev, staging, production) and maintain URL references throughout the
 * test suite. This prevents hardcoding URLs in tests and page objects.
 * 
 * Key Features:
 * - Centralized URL management
 * - Environment-based URL construction
 * - Easy environment switching
 * - Consistent URL usage across tests
 * 
 * Usage:
 * Import and use: const URLs = require('./constants/urls')
 * Navigate: await page.goto(URLs.login)
 */

const baseURL = process.env.BASE_URL || 'https://example.com';

const URLs = {
  base: baseURL,
  home: `${baseURL}/`,
  login: `${baseURL}/login`,
  signup: `${baseURL}/signup`,
  dashboard: `${baseURL}/dashboard`,
  profile: `${baseURL}/profile`,
  settings: `${baseURL}/settings`,
  logout: `${baseURL}/logout`,
};

module.exports = URLs;

