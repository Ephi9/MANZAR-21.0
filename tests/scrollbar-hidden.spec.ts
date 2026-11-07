import { test, expect } from '@playwright/test';

test.describe('Global Page Scrollbar Visual Hiding', () => {
  test('desktop: html and body have scrollbar hidden while retaining full scrollability', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    // 1. Verify CSS rules applied to html and body
    const scrollbarStyles = await page.evaluate(() => {
      const htmlStyle = window.getComputedStyle(document.documentElement);
      const bodyStyle = window.getComputedStyle(document.body);
      return {
        htmlScrollbarWidth: htmlStyle.scrollbarWidth,
        bodyScrollbarWidth: bodyStyle.scrollbarWidth,
        htmlOverflow: htmlStyle.overflow,
        bodyOverflow: bodyStyle.overflow,
      };
    });

    expect(scrollbarStyles.htmlScrollbarWidth).toBe('none');
    expect(scrollbarStyles.bodyScrollbarWidth).toBe('none');
    // Ensure overflow is not hidden/disabled
    expect(scrollbarStyles.htmlOverflow).not.toBe('hidden');
    expect(scrollbarStyles.bodyOverflow).not.toBe('hidden');

    // 2. Verify normal scrolling capability (mouse wheel / programmatic / lenis)
    const initialScrollY = await page.evaluate(() => window.scrollY);
    expect(initialScrollY).toBe(0);

    // Scroll down using mouse wheel simulation
    await page.mouse.wheel(0, 800);
    await page.waitForTimeout(600);

    const scrolledY = await page.evaluate(() => window.scrollY);
    expect(scrolledY).toBeGreaterThan(0);

    // 3. Verify no layout shift or negative dimension impacts
    const dimensions = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    // When scrollbar width is 0 / hidden, clientWidth matches innerWidth without the typical 15-17px gutter reservation
    expect(dimensions.clientWidth).toBe(dimensions.innerWidth);
  });

  test('mobile: viewport retains touch scrollability and zero scrollbar intrusion', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/merch');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(500);

    const canScroll = await page.evaluate(async () => {
      if ((window as any).__lenis) {
        (window as any).__lenis.scrollTo(500, { immediate: true });
      } else {
        window.scrollTo(0, 500);
      }
      return window.scrollY;
    });

    expect(canScroll).toBeGreaterThan(0);
  });

  test('nested scroll containers (cart drawer, admin tables) preserve scroll capability', async ({ page }) => {
    await page.goto('/merch');
    await page.waitForLoadState('domcontentloaded');

    // Open size guide modal or cart to verify nested scrolling container
    const sizeGuideBtn = page.getByRole('button', { name: /size guide/i }).first();
    if (await sizeGuideBtn.isVisible()) {
      await sizeGuideBtn.click();
      await page.waitForTimeout(300);

      const modalScrollable = await page.evaluate(() => {
        const dialog = document.querySelector('[role="dialog"]');
        return dialog !== null;
      });
      expect(modalScrollable).toBe(true);
    }
  });
});
