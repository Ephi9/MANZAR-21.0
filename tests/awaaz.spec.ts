import { expect, test } from '@playwright/test';

test('AWAAZ filters distinct drives and keeps campaign and contact navigation accessible', async ({ page }, testInfo) => {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/awaaz');
    await expect(page.getByRole('heading', { level: 1, name: 'AWAAZ' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'AWAAZ navigation' }).getByRole('link', { name: 'MANZAR home' })).toHaveAttribute('href', '/');
    await page.getByRole('link', { name: 'Explore initiatives' }).click();
    await expect(page).toHaveURL(/#active-initiatives$/);
    const campaigns = page.locator('#active-initiatives article');
    await expect(campaigns).toHaveCount(4);
    const beach = page.getByRole('img', { name: 'AWAAZ volunteers taking part in a beach cleanup' });
    const giving = page.getByRole('img', { name: 'Student volunteers beneath the Joy of Giving banner' });
    await expect(beach.locator('..')).toHaveCSS('rotate', '90deg');
    await expect(giving.locator('..')).toHaveCSS('rotate', '90deg');
    const coastal = page.getByRole('button', { name: 'Coastal cleanup' });
    await coastal.focus();
    await page.keyboard.press('Enter');
    await expect(coastal).toBeFocused();
    await expect(coastal).toHaveAttribute('aria-pressed', 'true');
    await expect(campaigns).toHaveCount(2);
    await expect(page.getByRole('link', { name: 'Mangrove Ecosystem Cleanup' })).toHaveAttribute('href', '/events/mangrove-cleanup');
    await expect(page.getByRole('link', { name: 'Coastal Beach Cleanup' })).toHaveAttribute('href', '/events/beach-cleanup-21');
    await page.getByRole('button', { name: 'Health', exact: true }).click();
    await expect(campaigns).toHaveCount(1);
    await page.getByRole('button', { name: 'All initiatives' }).click();
    await expect(campaigns).toHaveCount(4);
    await expect(page.getByRole('link', { name: 'Email the team' })).toHaveAttribute('href', /^mailto:/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (width !== 320) {
      for (const photo of await page.locator('main img').all()) {
        await photo.scrollIntoViewIfNeeded();
        await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: testInfo.outputPath(`awaaz-${width}.png`), fullPage: true, animations: 'disabled' });
    }
  }
});

test('AWAAZ effects respect reduced motion and scroll reveals are shared with About', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/awaaz');
  const introPhoto = page.getByRole('figure');
  const campaignHeading = page.getByRole('heading', { name: 'Find an initiative' }).locator('..');
  await expect(introPhoto).toHaveCSS('animation-name', 'none');
  await expect(campaignHeading).toHaveCSS('animation-name', 'none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(introPhoto).toHaveCSS('animation-duration', '0.62s');
  await page.goto('/about');
  await expect(page.locator('.scroll-kinetic-reveal').first()).toHaveCSS('animation-name', 'scrollKineticReveal');
});
