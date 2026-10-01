import { test, expect } from '@playwright/test';

test.describe('MANZAR 21.0 - Smoke & UI Regression Suite', () => {
  test('homepage should load with correct title and branding', async ({ page }) => {
    // In local dev or live staging, fallback to baseURL
    const response = await page.goto('/');
    expect(response?.status()).toBeLessThan(400);
    await expect(page).toHaveTitle(/MANZAR/i);
  });

  test('events route responds with valid status', async ({ page }) => {
    const response = await page.goto('/events');
    expect(response?.status()).toBeLessThan(400);
  });

  test('schedule route responds with valid status', async ({ page }) => {
    const response = await page.goto('/schedule');
    expect(response?.status()).toBeLessThan(400);
  });

  test('about route responds with valid status', async ({ page }) => {
    const response = await page.goto('/about');
    expect(response?.status()).toBeLessThan(400);
  });
});
