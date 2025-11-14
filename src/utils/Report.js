/**
 * @fileoverview Report - Test execution reporting and statistics utility
 * 
 * Purpose:
 * This file provides a utility for tracking and reporting test execution results. It collects
 * test results (passed, failed, skipped), calculates statistics (pass rate, counts), and
 * generates summary reports. This complements Playwright's built-in reporting with custom
 * reporting capabilities.
 * 
 * Key Features:
 * - Track test results (passed, failed, skipped)
 * - Calculate test statistics (pass rate, counts)
 * - Generate summary reports
 * - Store test execution metadata (duration, timestamps)
 * 
 * Usage:
 * Add test results: report.addTestResult('Test Name', 'passed', null, 1000)
 * Get summary: console.log(report.generateSummary())
 */

class Report {
  constructor() {
    this.testResults = [];
  }

  /**
   * Add test result
   * @param {string} testName - Test name
   * @param {string} status - Test status (passed, failed, skipped)
   * @param {string} error - Error message if failed
   * @param {number} duration - Test duration in milliseconds
   */
  addTestResult(testName, status, error = null, duration = 0) {
    this.testResults.push({
      testName,
      status,
      error,
      duration,
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Get test results
   * @returns {Array} Array of test results
   */
  getTestResults() {
    return this.testResults;
  }

  /**
   * Get passed tests count
   * @returns {number} Count of passed tests
   */
  getPassedCount() {
    return this.testResults.filter(result => result.status === 'passed').length;
  }

  /**
   * Get failed tests count
   * @returns {number} Count of failed tests
   */
  getFailedCount() {
    return this.testResults.filter(result => result.status === 'failed').length;
  }

  /**
   * Get skipped tests count
   * @returns {number} Count of skipped tests
   */
  getSkippedCount() {
    return this.testResults.filter(result => result.status === 'skipped').length;
  }

  /**
   * Get total tests count
   * @returns {number} Total count of tests
   */
  getTotalCount() {
    return this.testResults.length;
  }

  /**
   * Get pass rate percentage
   * @returns {number} Pass rate percentage
   */
  getPassRate() {
    const total = this.getTotalCount();
    if (total === 0) return 0;
    return (this.getPassedCount() / total) * 100;
  }

  /**
   * Generate summary report
   * @returns {string} Summary report
   */
  generateSummary() {
    const summary = {
      total: this.getTotalCount(),
      passed: this.getPassedCount(),
      failed: this.getFailedCount(),
      skipped: this.getSkippedCount(),
      passRate: this.getPassRate().toFixed(2) + '%'
    };

    return `
Test Execution Summary
======================
Total Tests: ${summary.total}
Passed: ${summary.passed}
Failed: ${summary.failed}
Skipped: ${summary.skipped}
Pass Rate: ${summary.passRate}
    `.trim();
  }

  /**
   * Clear test results
   */
  clear() {
    this.testResults = [];
  }
}

module.exports = new Report();

