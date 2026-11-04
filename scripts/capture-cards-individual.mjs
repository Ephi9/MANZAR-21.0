import { chromium } from 'playwright';
import path from 'path';

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log('Navigating to http://localhost:3000/merch...');
  await page.goto('http://localhost:3000/merch', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);

  const artifactDir = 'C:/Users/rohit/.gemini/antigravity/brain/70480033-2dc8-4725-b91a-b5440ddf436b';

  // 1. Capture rail hero section
  const railHero = page.locator('section[aria-roledescription="clothing rail"]');
  if (await railHero.count() > 0) {
    await railHero.screenshot({ path: path.join(artifactDir, 'verified_rail_hero_fixed.png') });
    console.log('Saved verified_rail_hero_fixed.png');
  }

  // 2. Scroll to #drops
  await page.evaluate(() => {
    const el = document.getElementById('drops');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(1000);

  // Locate the cards in the catalog
  const cards = page.locator('#drops .group');
  const count = await cards.count();
  console.log(`Found ${count} product cards in #drops`);

  // Screenshot all 3 cards front
  await page.screenshot({ path: path.join(artifactDir, 'verified_all_cards_front.png') });
  console.log('Saved verified_all_cards_front.png');

  for (let i = 0; i < count; i++) {
    const card = cards.nth(i);
    // Take front screenshot
    await card.screenshot({ path: path.join(artifactDir, `card_${i + 1}_verified_front.png`) });
    console.log(`Saved card_${i + 1}_verified_front.png`);

    // Click 'Back' inside THIS specific card
    const backBtn = card.locator('button', { hasText: /^back$/i });
    if (await backBtn.count() > 0) {
      await backBtn.click();
      await page.waitForTimeout(600);
      await card.screenshot({ path: path.join(artifactDir, `card_${i + 1}_verified_back.png`) });
      console.log(`Saved card_${i + 1}_verified_back.png`);
    }

    // Click 'Side' inside THIS specific card
    const sideBtn = card.locator('button', { hasText: /^side$/i });
    if (await sideBtn.count() > 0) {
      await sideBtn.click();
      await page.waitForTimeout(600);
      await card.screenshot({ path: path.join(artifactDir, `card_${i + 1}_verified_side.png`) });
      console.log(`Saved card_${i + 1}_verified_side.png`);
    }
  }

  await browser.close();
  console.log('Finished capturing all verification angles.');
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
