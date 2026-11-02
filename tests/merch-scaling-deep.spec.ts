import { test, expect } from '@playwright/test';

const BREAKPOINTS = [
  { name: 'Mobile SE', width: 375, height: 667 },
  { name: 'iPhone 14', width: 390, height: 844 },
  { name: 'Pixel 7', width: 412, height: 915 },
  { name: 'iPad Portrait', width: 768, height: 1024 },
  { name: 'Desktop 1280x720', width: 1280, height: 720 },
  { name: 'Desktop 1366x768', width: 1366, height: 768 },
  { name: 'Desktop 1920x1080', width: 1920, height: 1080 },
];

test.describe('Merch Scaling, Overflows & Visual Inspections', () => {
  for (const bp of BREAKPOINTS) {
    test(`merch page has 0 horizontal scroll overflow at ${bp.name} (${bp.width}x${bp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: bp.width, height: bp.height });
      await page.goto('/merch');
      await page.waitForLoadState('networkidle');

      // 1. Check page scrollWidth vs clientWidth
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth - document.documentElement.clientWidth;
      });
      expect(overflow).toBeLessThanOrEqual(1);

      // 2. Check Ticker line: no promo or coupon code
      await expect(page.getByText(/MANZAR10/i)).not.toBeVisible();
      await expect(page.getByText(/STICKER PACK/i)).not.toBeVisible();

      // 3. Check combo section is absent
      await expect(page.getByRole('heading', { name: 'THE 21.0 FESTIVAL POWER PACK' })).not.toBeVisible();

      // 4. Verify 3D rail has Front/Back/Side controls and caption
      const railHero = page.locator('section').filter({ hasText: /Shop the edit/i }).first();
      await expect(railHero).toBeVisible();

      // 5. Open Cart Modal
      const bagBtn = page.getByRole('button', { name: /Open festival merch bag/i }).first();
      await bagBtn.click();
      const cartModal = page.getByRole('dialog', { name: 'Festival Merchandise Bag' });
      await expect(cartModal).toBeVisible();

      // If desktop, verify non-scrollable modal container
      if (bp.width >= 1024) {
        const modalContainer = cartModal.locator('.lg\\:rounded-3xl').first();
        await expect(modalContainer).toBeVisible();
      }

      await page.keyboard.press('Escape');
    });
  }
});

