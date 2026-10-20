import { test, expect } from '@playwright/test';

test('homepage loads and displays branding', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/MANZAR/i);
});
