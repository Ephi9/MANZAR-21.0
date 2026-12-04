import { test, expect } from '@playwright/test';

test('schedule shows the announced competition days and separate Pronite', async ({ page }) => {
  await page.goto('/schedule');
  const stages = page.getByRole('heading', { level: 3 });
  const titles = await stages.allTextContents();
  expect(titles.indexOf('Mangrove Eco-Restoration')).toBeGreaterThan(titles.indexOf('MANZAR 21.0 Cultural Arena'));
  await expect(page.getByText('Pre-Fest (Dates TBA)', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: /9–12 & 16 January/i }).click();
  await expect(page.getByText('E-Clash: Esports Invitational Finale', { exact: true })).toBeVisible();
  await expect(page.getByText('Bandwars: Live Band Showdown', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: /PRONITE.*16 Jan/i }).click();
  await expect(page.getByText('Celebrity Headline Pronite Concert', { exact: true })).toBeVisible();
});

test('Bandwars displays the fee and supplied registration QR asset is served', async ({ page, request }) => {
  await page.goto('/events/bandwars');
  await expect(page.getByText('₹699 per team', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('₹15,000', { exact: true }).first()).toBeVisible();
  const qr = await request.get('/payments/registration-sbi-qr.png');
  expect(qr.status()).toBe(200);
  expect(qr.headers()['content-type']).toContain('image/png');
});
