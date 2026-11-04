import { chromium } from 'playwright';
import path from 'path';

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  console.log('Navigating to http://localhost:3000/merch...');
  await page.goto('http://localhost:3000/merch', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(2000);

  // 1. Screenshot of the clothing rail hero (front view)
  const heroFrontPath = path.resolve('c:/DEVops/manzar/public/merch/screenshot_rail_front.png');
  await page.screenshot({ path: heroFrontPath, fullPage: false });
  console.log('Saved:', heroFrontPath);

  // Also save to artifact directory
  const artifactDir = 'C:/Users/rohit/.gemini/antigravity/brain/70480033-2dc8-4725-b91a-b5440ddf436b';
  await page.screenshot({ path: path.join(artifactDir, 'merch-rail-front-updated.png') });

  // 2. Click the white t-shirt or lift it / click Back button to view the back
  // Look for garment elements or buttons
  const backButtons = page.locator('button:has-text("Back"), [aria-label*="Back"], button:has-text("Show back")');
  const count = await backButtons.count();
  console.log('Found back buttons:', count);

  // Try clicking the first garment to turn it
  const firstGarment = page.locator('[data-garment]').first();
  if (await firstGarment.count() > 0) {
    console.log('Clicking first garment to inspect interaction...');
    await firstGarment.click();
    await page.waitForTimeout(1000);

    // Look for flip/turn/back button
    const turnBtn = page.locator('button:has-text("Back"), button:has-text("Turn"), [aria-label*="back"]').first();
    if (await turnBtn.count() > 0) {
      await turnBtn.click();
      await page.waitForTimeout(1000);
    }
    await page.screenshot({ path: path.join(artifactDir, 'merch-rail-back-updated.png') });
    console.log('Saved back screenshot');
  }

  await browser.close();
  console.log('Done screenshots!');
}

run().catch(err => {
  console.error('Screenshot error:', err);
  process.exit(1);
});

