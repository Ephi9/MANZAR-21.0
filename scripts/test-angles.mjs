import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/merch', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // 1. Scroll to catalog drops section
  await page.evaluate(() => {
    const el = document.getElementById('drops');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(1000);

  await page.screenshot({ path: 'c:/DEVops/manzar/public/merch/screenshot_catalog_front.png' });
  console.log('Saved catalog front');

  // Find all buttons with text 'back'
  const backButtons = page.locator('button', { hasText: /^back$/i });
  const count = await backButtons.count();
  console.log('Found back buttons:', count);

  if (count > 0) {
    await backButtons.first().click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'c:/DEVops/manzar/public/merch/screenshot_catalog_back.png' });
    console.log('Saved catalog back screenshot');
  }

  await browser.close();
  console.log('Finished angle verification.');
}

main().catch(console.error);

