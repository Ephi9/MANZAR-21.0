import { expect, test } from '@playwright/test';
import { MERCH_PRODUCTS } from '../src/data/merch-data';

for (const width of [1440, 1280, 390, 320]) {
  test(`competition and cart redesign remains usable at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.route('**/api/auth/session', route => route.fulfill({ json: { user: null } }));
    await page.route('**/api/merch/orders**', route => {
      expect(route.request().method()).toBe('GET');
      return route.fulfill({ json: { orders: [] } });
    });
    await page.goto('/events/bandwars');
    await expect(page.getByRole('heading', { name: 'Bandwars', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Register for Bandwars' })).toHaveAttribute('href', '/register/bandwars');
    await expect(page.getByRole('link', { name: 'Multi-Event Registration Cart' })).toHaveAttribute('href', '/cart');
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (width >= 1280) {
      const nav = page.getByRole('navigation', { name: 'Main navigation' });
      await expect(nav).toBeVisible();
      await expect(nav.getByRole('link', { name: 'Register', exact: true })).toHaveCount(0);
      await expect(nav.getByRole('link', { name: 'Archive', exact: true })).toBeVisible();
      const brand = await page.getByRole('link', { name: 'MANZAR Home' }).boundingBox();
      const navigation = await nav.boundingBox();
      const login = await page.locator('header').getByRole('link', { name: 'Login', exact: true }).boundingBox();
      expect(brand!.x + brand!.width).toBeLessThan(navigation!.x);
      expect(navigation!.x + navigation!.width).toBeLessThan(login!.x);
    }
    await page.screenshot({ path: testInfo.outputPath('competition.png') });

    await page.addInitScript(product => {
      localStorage.setItem('manzar_merch_cart', JSON.stringify([{ product, size: 'L', quantity: 1 }]));
    }, MERCH_PRODUCTS[0]);
    await page.goto('/merch');
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('button', { name: /Open festival merch bag/ }).filter({ visible: true }).click();
    const cart = page.getByRole('dialog', { name: 'Festival Merchandise Bag' });
    await expect(cart).toBeVisible();
    for (const label of ['Full Name', 'Roll / College', 'WhatsApp', 'Email Address']) {
      await expect(cart.getByLabel(label, { exact: false })).toBeAttached();
    }
    await expect(cart.getByRole('img', { name: /UPI Payment QR/ })).toBeAttached();
    const increase = cart.getByRole('button', { name: /Increase quantity/ });
    await increase.click();
    await increase.click();
    await expect(cart.getByText('Pay ₹756', { exact: true })).toBeAttached();
    await expect(cart.getByText('-₹84', { exact: true })).toBeAttached();
    await expect(cart.getByRole('button', { name: 'Confirm Pre-Order', exact: true })).toBeDisabled();
    await expect.poll(() => cart.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    await cart.getByRole('button', { name: 'Confirm Pre-Order', exact: true }).scrollIntoViewIfNeeded();
    await expect(cart.getByRole('button', { name: 'Confirm Pre-Order', exact: true })).toBeInViewport();
    await cart.getByText('Guest Checkout', { exact: true }).scrollIntoViewIfNeeded();
    await page.screenshot({ path: testInfo.outputPath('cart.png') });
    await cart.getByRole('button', { name: 'My Pre-Orders', exact: true }).click();
    await expect(cart.getByText('No pre-orders recorded yet.', { exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(cart).not.toBeVisible();
  });
}
