import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.manzar21.me/');
  await page.getByRole('link', { name: 'Merch' }).click();
  await page.getByRole('link', { name: 'Gallery' }).click();
  await page.goto('https://www.manzar21.me/merch');
  await page.getByRole('group', { name: 'Clothing rail' }).click();
  await page.getByRole('group', { name: 'Clothing rail' }).click();
  await page.getByRole('link', { name: 'Events' }).click();
});