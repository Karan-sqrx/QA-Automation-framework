#!/bin/bash

/**
 * @fileoverview run-tests.sh - Jenkins test execution script
 * 
 * Purpose:
 * This script executes Playwright tests with configurable options for browser,
 * tags, and other test parameters. It's designed to be used in Jenkins pipelines
 * for consistent test execution.
 * 
 * Usage:
 * ./run-tests.sh [options]
 * Options:
 *   --browser: Browser to test (chromium, firefox, webkit, all)
 *   --tags: Test tags to filter (@smoke, @regression, etc.)
 *   --headed: Run in headed mode
 *   --workers: Number of parallel workers
 */

set -e  # Exit on error

# Default values
BROWSER="all"
TAGS=""
HEADED=""
WORKERS=""
PROJECT=""

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        --browser)
            BROWSER="$2"
            shift 2
            ;;
        --tags)
            TAGS="$2"
            shift 2
            ;;
        --headed)
            HEADED="--headed"
            shift
            ;;
        --workers)
            WORKERS="--workers=$2"
            shift 2
            ;;
        --project)
            PROJECT="--project=$2"
            shift 2
            ;;
        *)
            echo "Unknown option: $1"
            exit 1
            ;;
    esac
done

echo "=========================================="
echo "Running Playwright Tests"
echo "=========================================="
echo "Browser: $BROWSER"
echo "Tags: ${TAGS:-'none'}"
echo "Headed: ${HEADED:-'no'}"
echo "Workers: ${WORKERS:-'default'}"
echo "=========================================="

# Build test command
TEST_CMD="npx playwright test"

# Add browser/project
if [ -n "$PROJECT" ]; then
    TEST_CMD="$TEST_CMD $PROJECT"
elif [ "$BROWSER" != "all" ]; then
    TEST_CMD="$TEST_CMD --project=$BROWSER"
fi

# Add tags
if [ -n "$TAGS" ]; then
    TEST_CMD="$TEST_CMD --grep '$TAGS'"
fi

# Add other options
if [ -n "$HEADED" ]; then
    TEST_CMD="$TEST_CMD $HEADED"
fi

if [ -n "$WORKERS" ]; then
    TEST_CMD="$TEST_CMD $WORKERS"
fi

# Execute tests
echo "Executing: $TEST_CMD"
eval $TEST_CMD

EXIT_CODE=$?

if [ $EXIT_CODE -eq 0 ]; then
    echo ""
    echo "=========================================="
    echo "✅ All tests passed!"
    echo "=========================================="
else
    echo ""
    echo "=========================================="
    echo "❌ Tests failed with exit code: $EXIT_CODE"
    echo "=========================================="
fi

exit $EXIT_CODE

