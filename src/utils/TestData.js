/**
 * @fileoverview TestData - Test data management and generation utility
 * 
 * Purpose:
 * This file provides utilities for managing test data throughout the test suite. It handles
 * loading test data from JSON files, generating random test data (emails, strings, numbers),
 * and formatting dates. This centralizes test data management, making it easier to maintain
 * and update test data without modifying test code.
 * 
 * Key Features:
 * - Load and save JSON test data files
 * - Generate random test data (emails, strings, numbers)
 * - Date formatting utilities
 * - Centralized test data directory management
 * 
 * Usage:
 * Use for loading test data: const users = TestData.loadJSON('users.json')
 * Use for generating data: const email = TestData.generateRandomEmail()
 */

const fs = require('fs');
const path = require('path');
class TestData {
  constructor() {
    this.dataDir = path.join(process.cwd(), 'test-data');
    this.ensureDataDirectory();
  }

  /**
   * Ensure test data directory exists
   */
  ensureDataDirectory() {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
  }

  /**
   * Load JSON data from file
   * @param {string} filename - JSON filename
   * @returns {Object} Parsed JSON data
   */
  loadJSON(filename) {
    const filePath = path.join(this.dataDir, filename);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Test data file not found: ${filePath}`);
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  }

  /**
   * Save JSON data to file
   * @param {string} filename - JSON filename
   * @param {Object} data - Data to save
   */
  saveJSON(filename, data) {
    const filePath = path.join(this.dataDir, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  }

  /**
   * Generate random string
   * @param {number} length - String length
   * @returns {string} Random string
   */
  generateRandomString(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Generate random email
   * @returns {string} Random email
   */
  generateRandomEmail() {
    return `test_${this.generateRandomString(8)}@example.com`;
  }

  /**
   * Generate random number
   * @param {number} min - Minimum value
   * @param {number} max - Maximum value
   * @returns {number} Random number
   */
  generateRandomNumber(min = 0, max = 100) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Get current timestamp
   * @returns {string} Timestamp string
   */
  getTimestamp() {
    return new Date().toISOString();
  }

  /**
   * Get formatted date
   * @param {Date} date - Date object
   * @param {string} format - Date format
   * @returns {string} Formatted date
   */
  getFormattedDate(date = new Date(), format = 'YYYY-MM-DD') {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    return format
      .replace('YYYY', year)
      .replace('MM', month)
      .replace('DD', day);
  }
}

module.exports = new TestData();

