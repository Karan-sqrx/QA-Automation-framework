#!/bin/bash

/**
 * @fileoverview install-dependencies.sh - Jenkins dependency installation script
 * 
 * Purpose:
 * This script handles the installation of all dependencies required for running
 * Playwright tests in Jenkins. It ensures Node.js, npm, and Playwright browsers
 * are properly installed and configured.
 * 
 * Usage:
 * Run this script in Jenkins pipeline setup stage or as a separate build step.
 */

set -e  # Exit on error

echo "=========================================="
echo "Installing Dependencies for Playwright"
echo "=========================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js 16 or higher"
    exit 1
fi

# Display versions
echo "Node.js version: $(node --version)"
echo "npm version: $(npm --version)"

# Install project dependencies
echo ""
echo "Installing npm dependencies..."
npm ci

# Install Playwright browsers
echo ""
echo "Installing Playwright browsers..."
npx playwright install --with-deps

# Verify installation
echo ""
echo "Verifying Playwright installation..."
npx playwright --version

echo ""
echo "=========================================="
echo "Dependencies installed successfully!"
echo "=========================================="

