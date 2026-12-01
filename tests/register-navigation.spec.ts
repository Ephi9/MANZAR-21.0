import { test, expect } from '@playwright/test';

test('Register opens event selection and Home returns to the main page', async ({ page }) => {
  await page.route('**/api/cart/state', route => route.fulfill({ json: { authenticated: false, competitions: [], user: null } }));
  await page.goto('/about');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Register', exact: true }).click();
  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByRole('heading', { name: 'Choose your event' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Home', exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
});

test('schedule switches views on a small phone without overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/schedule');
  await expect(page.getByRole('heading', { name: 'Your festival, planned.' })).toBeVisible();
  await page.getByRole('button', { name: '8–12 January' }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('button', { name: 'Festival timeline', exact: true }).click();
});
