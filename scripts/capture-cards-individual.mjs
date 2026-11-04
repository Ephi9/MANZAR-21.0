import { chromium } from 'playwright';
import path from 'path';

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log('Navigating to http://localhost:3000/merch...');
  await page.goto('http://localhost:3000/merch', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const artifactDir = 'C:/Users/rohit/.gemini/antigravity/brain/70480033-2dc8-4725-b91a-b5440ddf436b';

  // Scroll to #drops
  await page.evaluate(() => {
    const el = document.getElementById('drops');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(800);

  // Locate the cards in the catalog
  const cards = page.locator('#drops .group');
  const count = await cards.count();
  console.log(`Found ${count} product cards in #drops`);

  for (let i = 0; i < count; i++) {
    const card = cards.nth(i);
    // Take front screenshot
    await card.screenshot({ path: path.join(artifactDir, `card_${i + 1}_browser_front.png`) });
    console.log(`Saved card_${i + 1}_browser_front.png`);

    // Click 'Back' inside THIS specific card
    const backBtn = card.locator('button', { hasText: /^back$/i });
    if (await backBtn.count() > 0) {
      await backBtn.click();
      await page.waitForTimeout(500);
      await card.screenshot({ path: path.join(artifactDir, `card_${i + 1}_browser_back.png`) });
      console.log(`Saved card_${i + 1}_browser_back.png`);
    } else {
      console.log(`No back button found in card ${i + 1}`);
    }
  }

  await browser.close();
  console.log('Finished capturing all card angles.');
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});

