import { test, expect } from '@playwright/test';

test('merch page clothing rail and navigation flow', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('/');
  await expect(page).toHaveTitle(/MANZAR/i);

  // Navigate to Merch via navbar
  const merchLink = page.getByRole('link', { name: 'Merch', exact: true });
  await expect(merchLink).toBeVisible();
  await merchLink.click();
  await expect(page).toHaveURL(/\/merch/);
  await expect(page).toHaveTitle(/Merchandise|MANZAR/i);

  // Navigate to Gallery via navbar
  const galleryLink = page.getByRole('link', { name: 'Gallery' });
  await expect(galleryLink).toBeVisible();
  await galleryLink.click();
  await expect(page).toHaveURL(/\/gallery/);

  // Return to Merch
  await page.goto('/merch');
  await expect(page).toHaveTitle(/Merchandise|MANZAR/i);

  // Verify Clothing rail group is present and visible
  const clothingRail = page.getByRole('group', { name: 'Clothing rail' });
  await expect(clothingRail).toBeVisible();

  // Test interactive click on clothing rail
  await clothingRail.click();

  // If detail modal opened, dismiss it so navbar links are unblocked
  const closeBtn = page.getByRole('button', { name: /Close/i });
  if (await closeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
    await closeBtn.click();
  } else {
    await page.keyboard.press('Escape');
  }

  // Verify Shop the edit CTA is present
  const shopEditBtn = page.getByRole('button', { name: /Shop the edit/i });
  await expect(shopEditBtn).toBeVisible();

  // Navigate to Events via navbar
  const eventsLink = page.getByRole('link', { name: 'Events' });
  await expect(eventsLink).toBeVisible();
  await eventsLink.click();
  await expect(page).toHaveURL(/\/events/);
});