/**
 * @fileoverview api-example.spec.js - Example API test suite
 * 
 * Purpose:
 * This file demonstrates how to write API tests using Playwright's request context.
 * It shows examples of common API operations like GET, POST, PATCH, and DELETE requests,
 * along with response validation. API tests are useful for testing backend functionality
 * independently of the UI, providing faster and more reliable tests for API endpoints.
 * 
 * Key Features:
 * - API request examples (GET, POST, PATCH, DELETE)
 * - Response status validation
 * - Response body validation
 * - Environment-based API URL configuration
 * 
 * Usage:
 * Use this as a template for creating API test suites. Customize endpoints and validation
 * based on your application's API structure and requirements.
 */

const { test, expect } = require('@playwright/test');

test.describe('API Tests Example', () => {
  const baseURL = process.env.API_BASE_URL || 'https://api.example.com';

  test('should get user data', async ({ request }) => {
    const response = await request.get(`${baseURL}/users/1`);
    expect(response.status()).toBe(200);
    
    const userData = await response.json();
    expect(userData).toHaveProperty('id');
    expect(userData).toHaveProperty('name');
  });

  test('should create a new user', async ({ request }) => {
    const newUser = {
      name: 'Test User',
      email: 'test@example.com'
    };

    const response = await request.post(`${baseURL}/users`, {
      data: newUser
    });

    expect(response.status()).toBe(201);
    const createdUser = await response.json();
    expect(createdUser.name).toBe(newUser.name);
    expect(createdUser.email).toBe(newUser.email);
  });

  test('should update user data', async ({ request }) => {
    const updatedData = {
      name: 'Updated User'
    };

    const response = await request.patch(`${baseURL}/users/1`, {
      data: updatedData
    });

    expect(response.status()).toBe(200);
    const updatedUser = await response.json();
    expect(updatedUser.name).toBe(updatedData.name);
  });

  test('should delete user', async ({ request }) => {
    const response = await request.delete(`${baseURL}/users/1`);
    expect(response.status()).toBe(204);
  });
});

