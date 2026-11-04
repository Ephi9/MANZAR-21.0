import { chromium } from 'playwright';
import path from 'path';

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto('http://localhost:3000/merch', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  const artifactDir = 'C:/Users/rohit/.gemini/antigravity/brain/70480033-2dc8-4725-b91a-b5440ddf436b';

  // Find garments on the rail
  const garments = page.locator('[data-garment]');
  const count = await garments.count();
  console.log(`Found ${count} garments on rail`);

  if (count >= 2) {
    // Click the 2nd garment (first black tee: Electric Noir / Leave The Noise Out)
    console.log('Hovering/clicking garment 1 (black tee)...');
    await garments.nth(1).hover();
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(artifactDir, 'black_tee_hovered_front.png') });

    // Also click the 3rd garment (second black tee: Vague)
    if (count >= 3) {
      console.log('Hovering/clicking garment 2 (second black tee)...');
      await garments.nth(2).hover();
      await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(artifactDir, 'black_tee_2_hovered_front.png') });
    }
  }

  await browser.close();
  console.log('Done black tee rail captures.');
}

main().catch(console.error);

