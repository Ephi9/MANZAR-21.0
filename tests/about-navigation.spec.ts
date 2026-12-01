import { test, expect } from '@playwright/test';

for (const width of [1440, 390, 320]) {
  test(`About layout and client navigation at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 940 });
    await page.route('**/api/auth/session', route => route.fulfill({ json: { user: null } }));
    await page.goto('/about');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('A campus.A culture.A little chaos.');
    await expect(page.getByRole('link', { name: 'Meet AWAAZ' })).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const alt of ['A crowd filling the ICT Mumbai concert venue beneath pink stage lights', 'A dancer performing on the MANZAR stage', 'AWAAZ volunteers taking part in a community cleanup']) {
      const image = page.getByRole('img', { name: alt, exact: true });
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.complete && node.naturalWidth > 0)).toBe(true);
    }
    await page.getByRole('heading', { level: 1 }).scrollIntoViewIfNeeded();
    await page.screenshot({ path: testInfo.outputPath(`about-${width}.png`), fullPage: true });
    await page.evaluate(() => document.querySelector('header')?.setAttribute('data-navigation-check', 'persistent'));
    await page.getByRole('link', { name: 'Find your event' }).click();
    await expect(page).toHaveURL(/\/events$/);
    await expect(page.locator('header[data-navigation-check="persistent"]')).toBeVisible();
    await expect(page.locator('main').first()).toHaveCSS('opacity', '1');
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.querySelector('header')!).position)).toBe('fixed');
    await page.goBack();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
}

test('reduced motion keeps content immediately visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/about');
  await expect(page.locator('main').first()).toHaveCSS('opacity', '1');
  await page.getByRole('link', { name: 'Find your event' }).click();
  await expect(page).toHaveURL(/\/events$/);
  await expect(page.locator('main').first()).toHaveCSS('opacity', '1');
});
