/**
 * @fileoverview selectors - Centralized CSS selectors and locators
 * 
 * Purpose:
 * This file centralizes common CSS selectors and locators used across the application.
 * By maintaining selectors in one place, it becomes easier to update them when the UI changes,
 * reducing maintenance effort. This file should contain selectors that are used across
 * multiple pages or are common UI elements (buttons, forms, messages, etc.).
 * 
 * Key Features:
 * - Centralized selector definitions
 * - Organized by UI component type
 * - Easy to maintain and update
 * - Reduces selector duplication
 * 
 * Usage:
 * Import and use: const { CommonSelectors } = require('./constants/selectors')
 * Use in page objects: this.selectors.submitButton = CommonSelectors.submitButton
 */

const CommonSelectors = {
  // Navigation
  header: 'header',
  footer: 'footer',
  navigation: 'nav',
  menu: '.menu',
  
  // Buttons
  submitButton: 'button[type="submit"]',
  cancelButton: 'button[type="cancel"]',
  closeButton: '.close-button',
  
  // Forms
  input: 'input',
  textarea: 'textarea',
  select: 'select',
  checkbox: 'input[type="checkbox"]',
  radio: 'input[type="radio"]',
  
  // Messages
  successMessage: '.success-message, .alert-success',
  errorMessage: '.error-message, .alert-error',
  warningMessage: '.warning-message, .alert-warning',
  infoMessage: '.info-message, .alert-info',
  
  // Loading
  loader: '.loader, .spinner, [data-testid="loader"]',
  
  // Modals
  modal: '.modal, [role="dialog"]',
  modalClose: '.modal-close, [aria-label="Close"]',
  
  // Tables
  table: 'table',
  tableRow: 'tbody tr',
  tableHeader: 'thead th',
};

module.exports = CommonSelectors;

