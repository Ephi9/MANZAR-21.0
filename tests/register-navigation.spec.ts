import { test, expect } from '@playwright/test';

for (const width of [1280, 1440, 1820]) {
  test(`signed-in navbar search does not overlap navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.route('**/api/auth/session', route => route.fulfill({ json: { user: { name: 'A participant with a long name', role: 'STUDENT' } } }));
    await page.goto('/events');
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    const search = page.getByRole('searchbox', { name: 'Search events, categories, or venues' });
    const dashboard = page.locator('header').getByRole('link', { name: 'Dashboard', exact: true });
    await expect(dashboard).toBeVisible();
    const brandBox = (await page.getByRole('link', { name: 'MANZAR Home' }).boundingBox())!;
    const navBox = (await nav.boundingBox())!;
    const searchBox = (await search.boundingBox())!;
    const accountBox = (await dashboard.boundingBox())!;
    expect(brandBox.x + brandBox.width).toBeLessThan(navBox.x);
    expect(navBox.x + navBox.width).toBeLessThan(searchBox.x);
    expect(searchBox.x + searchBox.width).toBeLessThan(accountBox.x);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('navbar omits Register and Home returns to the main page', async ({ page }) => {
  await page.route('**/api/cart/state', route => route.fulfill({ json: { authenticated: false, competitions: [], user: null } }));
  await page.goto('/about');
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Register', exact: true })).toHaveCount(0);
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Home', exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
});

test('schedule switches views on a small phone without overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/schedule');
  await expect(page.getByRole('heading', { name: 'Your festival, planned.' })).toBeVisible();
  await page.getByRole('button', { name: '9–12 & 16 January' }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('button', { name: 'Festival timeline', exact: true }).click();
});
