/**
 * @fileoverview Logger - Centralized logging utility for test execution
 * 
 * Purpose:
 * This file provides a centralized logging system for test execution. It offers different log
 * levels (info, error, warn, debug, step) and automatically timestamps all log entries. The logger
 * can write logs to console and save them to files for later analysis. This helps with debugging
 * test failures and tracking test execution flow.
 * 
 * Key Features:
 * - Multiple log levels (info, error, warn, debug, step)
 * - Automatic timestamping
 * - Console and file logging
 * - Log file management
 * - Test step tracking
 * 
 * Usage:
 * Import and use logger in tests: logger.info('Message'), logger.step('Test step')
 */

const fs = require('fs');
const path = require('path');
class Logger {
  constructor() {
    this.logs = [];
    this.logDir = path.join(process.cwd(), 'logs');
    this.ensureLogDirectory();
  }

  /**
   * Ensure log directory exists
   */
  ensureLogDirectory() {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  /**
   * Get timestamp
   * @returns {string} Formatted timestamp
   */
  getTimestamp() {
    return new Date().toISOString();
  }

  /**
   * Format log message
   * @param {string} level - Log level
   * @param {string} message - Log message
   * @returns {string} Formatted log message
   */
  formatMessage(level, message) {
    return `[${this.getTimestamp()}] [${level}] ${message}`;
  }

  /**
   * Log info message
   * @param {string} message - Log message
   */
  info(message) {
    const logMessage = this.formatMessage('INFO', message);
    console.log(logMessage);
    this.logs.push(logMessage);
  }

  /**
   * Log error message
   * @param {string} message - Log message
   */
  error(message) {
    const logMessage = this.formatMessage('ERROR', message);
    console.error(logMessage);
    this.logs.push(logMessage);
  }

  /**
   * Log warning message
   * @param {string} message - Log message
   */
  warn(message) {
    const logMessage = this.formatMessage('WARN', message);
    console.warn(logMessage);
    this.logs.push(logMessage);
  }

  /**
   * Log debug message
   * @param {string} message - Log message
   */
  debug(message) {
    const logMessage = this.formatMessage('DEBUG', message);
    console.debug(logMessage);
    this.logs.push(logMessage);
  }

  /**
   * Log step message
   * @param {string} message - Step message
   */
  step(message) {
    const logMessage = this.formatMessage('STEP', message);
    console.log(logMessage);
    this.logs.push(logMessage);
  }

  /**
   * Save logs to file
   * @param {string} filename - Log filename
   */
  saveToFile(filename = `test-${Date.now()}.log`) {
    const filePath = path.join(this.logDir, filename);
    fs.writeFileSync(filePath, this.logs.join('\n'));
    this.info(`Logs saved to ${filePath}`);
  }

  /**
   * Clear logs
   */
  clear() {
    this.logs = [];
  }

  /**
   * Get all logs
   * @returns {Array} Array of log messages
   */
  getLogs() {
    return this.logs;
  }
}

// Export singleton instance
module.exports = new Logger();

