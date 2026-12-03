import { expect, test } from '@playwright/test';
import { loadEnvConfig } from '@next/env';
import { SESSION_COOKIE_NAME } from '../src/lib/constants';

test('admin overview exposes registrations, proofs and custom artwork on desktop and mobile', async ({ context, page, baseURL }, testInfo) => {
  loadEnvConfig(process.cwd());
  const { encrypt } = await import('../src/lib/session');
  const token = await encrypt({ userId: 'admin-workspace-test', role: 'ADMIN', expiresAt: new Date(Date.now() + 60000) });
  await context.addCookies([{ name: SESSION_COOKIE_NAME, value: token, url: baseURL! }]);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/admin');
  await expect(page.getByRole('heading', { name: 'Festival overview' })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('admin-desktop.png') });
  const operations = page.getByRole('region', { name: 'Operations' });
  await expect(operations.getByRole('link', { name: /Manage registrations/ })).toHaveAttribute('href', '/admin/registrations');
  await expect(operations.getByRole('link', { name: /Review payment proofs/ })).toHaveAttribute('href', '/admin/payments');
  await operations.getByRole('link', { name: /Open orders, proofs and artwork/ }).click();
  await expect(page.getByRole('heading', { name: 'Merchandise Orders & Payment Proofs' })).toBeVisible();
  const artwork = page.getByRole('checkbox', { name: 'Custom artwork only' });
  await artwork.check();
  await expect(artwork).toBeChecked();

  await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.getByRole('button', { name: 'Open mobile menu' });
  await menu.click();
  await expect(page.getByRole('button', { name: 'Close menu' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole('navigation', { name: 'Admin navigation' }).getByRole('link', { name: 'Registrations' }).click();
  await expect(page.getByRole('heading', { name: 'Attendee Registrations' })).toBeVisible();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.goto('/admin');
  await expect(page.getByRole('heading', { name: 'Festival overview' })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('admin-mobile.png') });
  await page.goto('/admin/registration-controls');
  await expect(page.getByRole('heading', { name: 'Registration controls', exact: true })).toBeVisible();
});

test('college ID documents require an admin session', async ({ request }) => {
  const response = await request.get('/api/admin/verifications/document?kind=entry&id=fc38bdf8-9daf-44b6-8c9f-89d592880c10');
  expect(response.status()).toBe(401);
  expect(await response.text()).toBe('');
});

test('admin mouse wheel scrolls content with the scrollbar hidden', async ({ context, page, baseURL }) => {
  loadEnvConfig(process.cwd());
  const { encrypt } = await import('../src/lib/session');
  const token = await encrypt({ userId: 'admin-scroll-test', role: 'ADMIN', expiresAt: new Date(Date.now() + 60000) });
  await context.addCookies([{ name: SESSION_COOKIE_NAME, value: token, url: baseURL! }]);
  await page.setViewportSize({ width: 1200, height: 420 });
  await page.goto('/admin');
  const content = page.getByRole('main', { name: 'Admin workspace content' });
  await expect(content).toHaveCSS('scrollbar-width', 'none');
  await page.mouse.move(800, 300);
  await page.mouse.wheel(0, 500);
  await expect.poll(() => content.evaluate(node => node.scrollTop)).toBeGreaterThan(0);
});

test('volunteers reach the scanner and cannot open admin data', async ({ context, page, baseURL }) => {
  loadEnvConfig(process.cwd());
  const { encrypt } = await import('../src/lib/session');
  await page.goto('/volunteer');
  await expect(page.getByRole('heading', { name: 'Volunteer sign-in' })).toBeVisible();
  const token = await encrypt({ userId: 'volunteer-test', role: 'COORDINATOR', expiresAt: new Date(Date.now() + 60000) });
  await context.addCookies([{ name: SESSION_COOKIE_NAME, value: token, url: baseURL! }]);
  await page.goto('/admin/merch');
  await expect(page).toHaveURL(/\/volunteer$/);
  await expect(page.getByRole('button', { name: 'Sign out' })).toBeVisible();
  const proof = await context.request.get('/api/admin/verifications/document?kind=entry&id=fc38bdf8-9daf-44b6-8c9f-89d592880c10');
  expect(proof.status()).toBe(401);
});
