# Test Data Directory

## Purpose
This directory contains test data files used throughout the test suite. Test data is externalized from test code to make it easier to maintain and update without modifying test files.

## File: users.example.json

**Purpose:**
This file contains example user data for testing authentication and user-related functionality. It includes valid users, invalid users, and admin users with their credentials and profile information.

**Usage:**
```javascript
const TestData = require('../src/utils/TestData');
const users = TestData.loadJSON('users.json');
const validUser = users.validUser;
```

**Structure:**
- `validUser`: User with valid credentials for positive test cases
- `invalidUser`: User with invalid credentials for negative test cases
- `adminUser`: Admin user with elevated permissions

**Note:** 
- Copy `users.example.json` to `users.json` and update with your actual test data
- Never commit actual credentials to version control
- Use environment variables for sensitive data

