import { expect, test } from '@playwright/test';

test('landing page stays readable and navigable across screen sizes', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Make some noise.');
    await expect(page.getByRole('link', { name: 'Explore the events' })).toHaveAttribute('href', '/events');
    await expect(page.getByRole('link', { name: 'Shop MANZAR merch' })).toHaveAttribute('href', '/merch');
    await expect(page.locator('#events-section a[href^="/events/"]')).toHaveCount(6);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    const heading = await page.getByRole('heading', { level: 1 }).boundingBox();
    const header = await page.locator('header').boundingBox();
    expect(heading!.y).toBeGreaterThan(header!.y + header!.height);

    if (width < 1024) {
      await page.getByRole('button', { name: 'Toggle menu' }).click();
      const menu = page.getByTestId('mobile-menu');
      await expect(menu).toBeVisible();
      await expect(menu.getByRole('link', { name: 'Events', exact: true })).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(menu).toHaveCount(0);
    } else {
      await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    }

    if (width === 1440 || width === 390) {
      for (const image of await page.locator('main img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
      }
      await page.locator('footer').scrollIntoViewIfNeeded();
      await expect(page.locator('footer').getByRole('heading', { name: 'MANZAR 21.0' })).toBeVisible();
      await expect.poll(() => page.locator('footer .grid > div').evaluateAll((elements) => elements.every((element) => getComputedStyle(element).opacity === '1'))).toBe(true);
      await page.locator('#hero').scrollIntoViewIfNeeded();
      await expect.poll(() => page.locator('header').evaluate((element) => getComputedStyle(element).opacity === '1')).toBe(true);
      await page.screenshot({ path: testInfo.outputPath('landing-' + width + '.png'), fullPage: true });
    }
  }
  expect(errors).toEqual([]);
});

test('competition filters, tilt effects, and keyboard controls work', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#events-section');
  await section.getByRole('button', { name: 'Dance', exact: true }).click();
  await expect(section.getByRole('status')).toHaveText('2 experiences');
  await expect(section.locator('a[href^="/events/"]')).toHaveCount(2);
  await expect(section.getByRole('link', { name: /Street Dance Battle/ })).toBeVisible();
  await expect(section.getByRole('link', { name: /Bandwars/ })).toHaveCount(0);

  await section.getByRole('button', { name: 'Film', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(section.getByRole('status')).toHaveText('1 experience');
  await expect(section.locator('a[href^="/events/"]')).toHaveCount(1);
  await section.getByRole('button', { name: 'All events', exact: true }).click();
  await expect(section.locator('a[href^="/events/"]')).toHaveCount(6);

  const card = section.locator('a[href="/events/bandwars"]');
  const image = card.locator('img');
  await expect(image).toHaveAttribute('src', /competitions%2Fbandwars/);
  await card.hover({ position: { x: 35, y: 40 } });
  await expect.poll(() => card.locator('..').evaluate((element) => getComputedStyle(element).transform)).toContain('matrix3d');
  await expect(card.getByText('Explore event')).toBeVisible();
});

test('reduced motion disables cinematic loops and pointer tilt', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await page.locator('#hero i').evaluateAll((elements) => elements.every((element) => getComputedStyle(element).animationName === 'none'))).toBe(true);
  const card = page.locator('#events-section a[href="/events/bandwars"]');
  await card.hover({ position: { x: 35, y: 40 } });
  await expect.poll(() => card.locator('..').evaluate((element) => getComputedStyle(element).transform)).toBe('none');
  await page.locator('#events-section').getByRole('button', { name: 'Film', exact: true }).click();
  await expect(page.locator('#events-section a[href^="/events/"]')).toHaveCount(1);
});

test('homepage images load and event links open the existing detail page', async ({ page }) => {
  await page.goto('/');
  const images = page.locator('main img');
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
  }
  await page.getByRole('link', { name: /Bandwars/ }).click();
  await expect(page).toHaveURL(/\/events\/bandwars$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bandwars');
});
