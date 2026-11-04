import { chromium } from 'playwright';
import path from 'path';

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log('Opening http://localhost:3000/merch...');
  await page.goto('http://localhost:3000/merch', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  const artifactDir = 'C:/Users/rohit/.gemini/antigravity/brain/70480033-2dc8-4725-b91a-b5440ddf436b';

  // 1. Screenshot of the clothing rail hero
  await page.screenshot({ path: path.join(artifactDir, 'rail-hero-clean-verified.png') });
  console.log('Saved rail-hero-clean-verified.png');

  // 2. Scroll to catalog drops section
  await page.evaluate(() => {
    const el = document.getElementById('drops');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(1000);

  await page.screenshot({ path: path.join(artifactDir, 'catalog-fronts-clean-verified.png') });
  console.log('Saved catalog-fronts-clean-verified.png');

  // 3. Switch all 3 cards to back angle
  const backButtons = page.locator('button', { hasText: /^back$/i });
  const count = await backButtons.count();
  console.log(`Found ${count} back buttons`);

  for (let i = 0; i < count; i++) {
    try {
      await backButtons.nth(i).click();
    } catch (e) {
      console.log(`Click error on back button ${i}:`, e.message);
    }
  }
  await page.waitForTimeout(1000);

  await page.screenshot({ path: path.join(artifactDir, 'catalog-backs-clean-verified.png') });
  console.log('Saved catalog-backs-clean-verified.png');

  await browser.close();
  console.log('Done all verification captures.');
}

main().catch(err => {
  console.error('Capture error:', err);
  process.exit(1);
});

