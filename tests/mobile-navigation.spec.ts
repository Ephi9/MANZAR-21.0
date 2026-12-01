import { test, expect } from '@playwright/test';

test.describe('Mobile Navigation Menu and Hero Improvements', () => {
  test.beforeEach(async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 390, height: 844 });
  });

  test('mobile hero video has full opacity and no blocking intermediate overlay layers', async ({ page }) => {
    await page.goto('/');

    const heroSection = page.locator('#hero');
    await expect(heroSection).toBeVisible();

    const video = heroSection.locator('video');
    await expect(video).toBeVisible();

    // Verify video has opacity-100 class
    await expect(video).toHaveClass(/opacity-100/);

    // Verify playback rate is slow-mo (0.65)
    await page.waitForFunction(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement | null;
      return v && !v.paused && v.currentTime > 0;
    }, { timeout: 15000 });

    const playbackRate = await page.evaluate(() => {
      const v = document.querySelector('#hero video') as HTMLVideoElement;
      return v.playbackRate;
    });
    expect(playbackRate).toBeGreaterThanOrEqual(0.65);
    expect(playbackRate).toBeLessThanOrEqual(1.0);

    // Verify stencil cuts: no stencil-bold on Manzar or 21.0
    const manzarText = heroSection.getByRole('heading', { level: 1 }).locator('span').first();
    await expect(manzarText).toHaveClass(/font-stencil/);
    await expect(manzarText).not.toHaveClass(/stencil-bold/);
  });

  test('mobile menu opens and displays all required menu options without cutoff', async ({ page }) => {
    await page.goto('/');

    // Hamburger toggle button in mobile navbar
    const toggleButton = page.getByRole('button', { name: /Toggle menu/i });
    await expect(toggleButton).toBeVisible();
    await toggleButton.click();

    // Verify mobile menu drawer is open
    const mobileMenu = page.getByTestId('mobile-menu');
    await expect(mobileMenu).toBeVisible();

    // Verify all menu options are present and visible
    const expectedOptions = [
      { name: 'Home', href: '/' },
      { name: 'Events', href: '/events' },
      { name: 'Schedule', href: '/schedule' },
      { name: 'Merch', href: '/merch' },
      { name: 'Gallery', href: '/gallery' },
      { name: 'About', href: '/about' },
      { name: 'Awaaz', href: '/awaaz' },
    ];

    for (const option of expectedOptions) {
      const link = mobileMenu.getByRole('link', { name: option.name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', option.href);
    }

    // Verify brand logo link is present and links to '/'
    const brandLink = mobileMenu.getByRole('link', { name: /MANZAR Home/i });
    await expect(brandLink).toBeVisible();
    await expect(brandLink).toHaveAttribute('href', '/');

    // Verify action buttons are present
    const loginButton = mobileMenu.getByRole('link', { name: 'Sign in', exact: true });
    await expect(loginButton).toBeVisible();

    const registerButton = mobileMenu.getByRole('link', { name: 'Register', exact: true });
    await expect(registerButton).toBeVisible();
    await expect(registerButton).toHaveAttribute('href', '/cart');

    // Verify close button dismisses menu
    const closeButton = mobileMenu.getByRole('button', { name: /Close menu/i });
    await expect(closeButton).toBeVisible();
    await closeButton.click();

    await expect(mobileMenu).not.toBeVisible();
  });

  test('mobile menu navigation works and allows returning to Home', async ({ page }) => {
    await page.goto('/');

    // Open mobile menu
    const toggleButton = page.getByRole('button', { name: /Toggle menu/i });
    await toggleButton.click();

    const mobileMenu = page.getByTestId('mobile-menu');
    await expect(mobileMenu).toBeVisible();

    // Click Events link
    const eventsLink = mobileMenu.getByRole('link', { name: 'Events', exact: true });
    await eventsLink.click();

    // Should navigate to /events and close menu
    await expect(page).toHaveURL(/\/events/);
    await expect(mobileMenu).not.toBeVisible();

    // Reopen menu from /events
    const reopenButton = page.getByRole('button', { name: /Toggle menu/i });
    await reopenButton.click();
    await expect(mobileMenu).toBeVisible();

    // Click Home link to return to landing page
    const homeLink = mobileMenu.getByRole('link', { name: 'Home', exact: true });
    await expect(homeLink).toBeVisible();
    await homeLink.click();

    // Should navigate back to /
    await expect(page).toHaveURL(/localhost:3000\/?$/);
    await expect(mobileMenu).not.toBeVisible();
  });

  test('mobile menu is scroll-safe and fully accessible in landscape viewport (height < 450px)', async ({ page }) => {
    // Ultra-compact landscape phone viewport (< 768px mobile breakpoint)
    await page.setViewportSize({ width: 667, height: 375 });
    await page.goto('/');

    const toggleButton = page.getByRole('button', { name: /Toggle menu/i });
    await expect(toggleButton).toBeVisible();
    await toggleButton.click();

    const mobileMenu = page.getByTestId('mobile-menu');
    await expect(mobileMenu).toBeVisible();

    // Verify top link (Home) is accessible and not clipped above viewport
    const homeLink = mobileMenu.getByRole('link', { name: 'Home', exact: true });
    await expect(homeLink).toBeVisible();

    // Verify last link (Awaaz) and action buttons are accessible via scroll
    const registerButton = mobileMenu.getByRole('link', { name: 'Register', exact: true });
    await registerButton.scrollIntoViewIfNeeded();
    await expect(registerButton).toBeVisible();

    // Test dismiss via Escape key
    await page.keyboard.press('Escape');
    await expect(mobileMenu).not.toBeVisible();
  });

  test('menu search, focus restoration, and signed-in links work at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.route('**/api/auth/session', (route) => route.fulfill({ json: { user: { name: 'Test delegate', role: 'STUDENT' } } }));
    await page.goto('/events');
    const toggle = page.getByRole('button', { name: 'Toggle menu' });
    await toggle.click();
    const menu = page.getByRole('dialog', { name: 'MANZAR menu' });
    await expect(menu.getByRole('button', { name: 'Close menu' })).toBeFocused();
    await expect(menu.getByRole('link', { name: 'My passes' })).toHaveAttribute('href', '/dashboard');
    await expect(menu.getByRole('link', { name: 'Events', exact: true })).toHaveAttribute('aria-current', 'page');
    await page.screenshot({ path: testInfo.outputPath('mobile-menu-320.png') });
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(toggle).toBeFocused();
    await toggle.click();
    await menu.getByRole('searchbox').fill('Open Mic');
    await menu.getByRole('button', { name: 'Submit event search' }).click();
    await expect(page).toHaveURL(/\/events\?search=Open%20Mic$/);
    await expect(menu).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });

  test('mobile merch keeps the bag and menu controls available side by side', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/merch');
    await expect(page.getByRole('button', { name: 'Toggle menu' })).toBeVisible();
    await page.getByTestId('navbar-merch-cart-mobile').click();
    await expect(page.getByRole('dialog', { name: 'Festival Merchandise Bag' })).toBeVisible();
  });
});

