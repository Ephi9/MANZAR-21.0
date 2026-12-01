import { expect, test } from '@playwright/test';

test('gallery opens directly in the reference layout on desktop and mobile', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const width of [1200, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width === 1200 ? 768 : 900 });
    await page.goto('/gallery');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Curated Moments');
    await expect(page.getByText('A collection of stunning landscapes. Drag to explore, click to expand.')).toHaveCount(0);
    const rail = page.getByRole('region', { name: 'Photo gallery' });
    await expect(rail.getByRole('button', { name: /^View / })).toHaveCount(34);
    expect(await rail.locator('img').evaluateAll((images) => images.every((image) => {
      const source = new URL(image.getAttribute('src') || '', location.origin).searchParams.get('url') || '';
      return source.startsWith('/images/gallery/') || source === '/images/ict-mumbai-concert.jpg';
    }))).toBe(true);
    await expect(page.getByRole('link', { name: 'MANZAR Home', exact: true }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Explore the frames' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Scroll gallery right' })).toHaveCount(0);
    await expect(page.getByText('Sound. Movement. Community.')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const firstImage = rail.locator('img').first();
    await expect.poll(() => firstImage.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    if (width === 1200) {
      const mountain = await rail.getByRole('button', { name: 'View Manzar Night', exact: true }).boundingBox();
      const coast = await rail.getByRole('button', { name: 'View Taking the Stage', exact: true }).boundingBox();
      const forest = await rail.getByRole('button', { name: 'View The MANZAR Family', exact: true }).boundingBox();
      const desert = await rail.getByRole('button', { name: 'View In the Spotlight', exact: true }).boundingBox();
      expect(mountain!.width).toBe(500);
      expect(mountain!.height).toBe(500);
      expect(mountain!.y).toBeGreaterThan(90);
      expect(coast!.x).toBe(forest!.x);
      expect(forest!.y).toBeGreaterThan(coast!.y);
      expect(desert!.height).toBe(mountain!.height);
    }
    if (width === 1200 || width === 390) {
      await page.screenshot({ path: testInfo.outputPath('gallery-' + width + '.png'), fullPage: true, animations: 'disabled' });
    }
  }
  expect(errors).toEqual([]);
});

test('rotated archive photos stay upright in the rail and lightbox', async ({ page }) => {
  await page.goto('/gallery');
  const correctedPhotos = [
    ['Creative Preparations', '90deg'],
    ['Camp Nights', '90deg'],
    ['An Evening at Camp', '-90deg'],
    ['Beach Cleanup', '90deg'],
    ['Joy of Giving', '90deg'],
  ];
  for (const [title, rotation] of correctedPhotos) {
    const tile = page.getByRole('button', { name: `View ${title}`, exact: true });
    await expect(tile.locator('[data-photo-rotation]')).toHaveCSS('rotate', rotation);
  }
  await page.getByRole('button', { name: 'View An Evening at Camp', exact: true }).focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog.locator('[data-photo-rotation]')).toHaveCSS('rotate', '-90deg');
  const photo = dialog.getByRole('img', { name: 'An Evening at Camp' });
  await expect(photo).toHaveCSS('object-fit', 'contain');
  await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
});

test('lightbox supports keyboard navigation, focus trapping, and focus restoration', async ({ page }) => {
  await page.goto('/gallery');
  const firstTile = page.getByRole('button', { name: 'View Manzar Night', exact: true });
  await firstTile.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  const close = dialog.getByRole('button', { name: 'Close image view' });
  await expect(close).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('button', { name: 'Next image' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByRole('heading')).toHaveText('Taking the Stage');
  await page.keyboard.press('ArrowLeft');
  await expect(dialog.getByRole('heading')).toHaveText('Manzar Night');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(firstTile).toBeFocused();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
});

test('dragging does not open the lightbox and keyboard scrolling stays bounded', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/gallery');
  const rail = page.getByRole('region', { name: 'Photo gallery' });
  const track = rail.locator(':scope > div');
  const tile = rail.getByRole('button', { name: 'View Manzar Night', exact: true });
  const box = (await tile.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(box.x + 40, box.y + box.height * 0.5, { steps: 16 });
  await page.mouse.up();
  await expect.poll(() => track.evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41)).toBeLessThan(-100);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await rail.focus();
  await page.mouse.wheel(0, -100000);
  await expect.poll(() => track.evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41)).toBe(0);
  await rail.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => track.evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41)).toBeLessThan(-100);
  const lastTile = rail.getByRole('button', { name: 'View Mangrove Cleanup', exact: true });
  await lastTile.focus();
  await expect.poll(async () => {
    const bounds = await lastTile.boundingBox();
    return !!bounds && bounds.x >= -1 && bounds.x + bounds.width <= 1441;
  }).toBe(true);
});

test('reduced-motion mobile gallery opens by keyboard and closes from the backdrop', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/gallery');
  await expect(page.getByRole('heading', { name: 'Curated Moments' })).toBeVisible();
  const firstTile = page.getByRole('button', { name: 'View Manzar Night', exact: true });
  await firstTile.focus();
  await expect(firstTile).toBeFocused();
  await page.keyboard.press('Space');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('img')).toHaveAttribute('alt', 'Manzar Night');
  await dialog.getByRole('button', { name: 'Next image' }).click();
  await expect(dialog.getByRole('heading')).toHaveText('Taking the Stage');
  await page.mouse.click(3, 3);
  await expect(dialog).toHaveCount(0);
});

test('mouse wheel and trackpad scroll the gallery, not the page', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 768 });
  await page.goto('/gallery');
  const rail = page.getByRole('region', { name: 'Photo gallery' });
  const track = rail.locator(':scope > div');
  await expect(rail.getByRole('button')).toHaveCount(34);
  await page.getByRole('heading', { name: 'Curated Moments' }).hover();
  const pageY = await page.evaluate(() => scrollY);
  const position = () => track.evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41);
  await page.mouse.wheel(0, 320);
  await expect.poll(position).toBeLessThan(-250);
  expect(await page.evaluate(() => scrollY)).toBe(pageY);
  const afterVertical = await position();
  await page.mouse.wheel(220, 0);
  await expect.poll(position).toBeLessThan(afterVertical - 150);

  await page.mouse.wheel(0, 100000);
  const end = await rail.evaluate((element) => Math.min(0, element.clientWidth - element.firstElementChild!.scrollWidth));
  await expect.poll(position).toBe(end);
  await page.mouse.wheel(0, 500);
  await expect.poll(position).toBe(end);
  await page.mouse.wheel(0, -100000);
  await expect.poll(position).toBe(0);

  await rail.getByRole('button', { name: 'View Manzar Night', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.locator('img').hover();
  await page.mouse.wheel(0, 300);
  expect(await position()).toBe(0);
  await page.keyboard.press('Escape');
});
