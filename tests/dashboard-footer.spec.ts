import { test, expect } from '@playwright/test';
import { loadEnvConfig } from '@next/env';
import { SESSION_COOKIE_NAME } from '../src/lib/constants';

test('event footer uses heads, keeps secretary email, and falls back for missing heads', async ({ page }) => {
  await page.goto('/events/belladonna-pageant');
  const footer = page.locator('footer');
  await expect(footer).toHaveCount(1);
  await expect(footer.getByRole('heading', { name: 'Event heads' })).toHaveCount(1);
  await expect(footer.getByText('Shambhavi Fatode', { exact: true })).toHaveCount(1);
  await expect(footer.locator('a[href="mailto:manzarsecretary.ta@ictmumbai.edu.in"]')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Event Heads & Contact Details' })).toHaveCount(0);
  await page.goto('/events/e-clash');
  await expect(footer.getByRole('heading', { name: 'Secretaries Desk' })).toHaveCount(1);
  await expect(footer.getByText('Shreeya Giripunje', { exact: true })).toHaveCount(1);
  await page.goto('/about');
  await expect(footer.getByRole('heading', { name: 'Secretaries Desk' })).toHaveCount(1);
});

test('dashboard shows payment action, useful links and honest unavailable data on desktop and mobile', async ({ context, page, baseURL }, testInfo) => {
  loadEnvConfig(process.cwd());
  const { encrypt } = await import('../src/lib/session');
  const token = await encrypt({ userId: 'dashboard-local-test', role: 'STUDENT', expiresAt: new Date(Date.now() + 60000) });
  await context.addCookies([{ name: SESSION_COOKIE_NAME, value: token, url: baseURL! }]);
  await page.route('**/api/payments/manual', route => route.fulfill({ json: {
    instructions: { qrPath: '/payments/registration-sbi-qr.png', upiId: 'instituteofchemicaltechnology@sbi' },
    orders: [{ checkoutOrderId: 'test-order', orderNumber: 'LOCAL-TEST', amount: '699', reviewState: 'AWAITING_PROOF' }],
  } }));
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/dashboard');
    await expect(page.getByRole('heading', { name: 'Your MANZAR', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Complete your registration', exact: true })).toBeVisible();
    await expect(page.getByText(/OFFICIAL ENTRY CONFIRMED/)).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Festival schedule/ })).toHaveAttribute('href', '/schedule');
    await expect(page.getByRole('link', { name: /Account details/ })).toHaveAttribute('href', '/profile');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`dashboard-${width}.png`), fullPage: true });
  }
});
