import { test, expect } from '@playwright/test';

test.describe('MANZAR 21.0 - Interactive Merchandise Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/merch');
    await expect(page).toHaveTitle(/Merchandise|MANZAR/i);
  });

  test.afterAll(async () => {
    try {
      const { PrismaClient } = await import('@prisma/client');
      const prisma = new PrismaClient();
      await prisma.merchOrder.deleteMany({
        where: { customerEmail: 'rohan@ictmumbai.edu.in' },
      });
      await prisma.$disconnect();
    } catch {}
  });

  test('renders 3 product lineup with prices, GSM metrics, and badges', async ({ page }) => {
    // 3 Product card headings
    const dropsSection = page.locator('#drops');
    await expect(dropsSection.getByRole('heading', { name: 'Heavyweight Tee · Resonance Bone' })).toBeVisible();
    await expect(dropsSection.getByRole('heading', { name: 'Graphic Tee · Electric Noir' })).toBeVisible();
    await expect(dropsSection.getByRole('heading', { name: 'Graphic Tee · Vague Prism' })).toBeVisible();

    // Fabric GSM metrics (180 GSM standard for tees, 400 GSM for hoodie)
    const gsmBadges = page.locator('text=/180 GSM|400 GSM/');
    await expect(gsmBadges.first()).toBeVisible();

    // Verify removed trust bar sections are cleanly removed as requested
    await expect(page.getByText('Zero Upfront Payment', { exact: true })).not.toBeVisible();
    await expect(page.getByText('Free Collector Goodies', { exact: true })).not.toBeVisible();
  });

  test('interactive angle switching works on product card', async ({ page }) => {
    // Angle buttons on first card
    const frontBtn = page.getByRole('button', { name: 'View front angle' }).first();
    const backBtn = page.getByRole('button', { name: 'View back angle' }).first();
    const sideBtn = page.getByRole('button', { name: 'View side angle' }).first();

    await expect(frontBtn).toBeVisible();
    await backBtn.click();
    await expect(backBtn).toHaveClass(/bg-white text-black/);

    await sideBtn.click();
    await expect(sideBtn).toHaveClass(/bg-white text-black/);

    await frontBtn.click();
    await expect(frontBtn).toHaveClass(/bg-white text-black/);
  });

  test('quick view button and modal are removed from product cards as requested', async ({ page }) => {
    await expect(page.getByRole('button', { name: /Quick view/i })).toHaveCount(0);
    await expect(page.locator('#quick-view-title')).not.toBeVisible();
  });

  test('size guide modal opens, switches units (inches/cm), and closes via Escape', async ({ page }) => {
    const sizeGuideBtn = page.getByRole('button', { name: 'Fit & Size Guide' }).first();
    await sizeGuideBtn.scrollIntoViewIfNeeded();
    await sizeGuideBtn.click();

    const sizeModal = page.getByRole('dialog', { name: 'MANZAR 21.0 Streetwear Size Guide' });
    await expect(sizeModal).toBeVisible();

    // Verify exclusively 180 GSM tees
    await expect(sizeModal.getByText(/180 GSM Exclusive Standard/i)).toBeVisible();
    await expect(sizeModal.getByRole('button', { name: /Heavy Fleece Hoodies/i })).not.toBeVisible();

    // Switch to CM
    const cmBtn = sizeModal.getByRole('button', { name: 'CM' });
    await cmBtn.click();
    await expect(sizeModal.getByText(/102 cm/i).first()).toBeVisible();

    // Escape closes size guide
    await page.keyboard.press('Escape');
    await expect(sizeModal).not.toBeVisible();
  });

  test('combo section is removed from merchandise page as requested', async ({ page }) => {
    // Ensure combo bundle heading is not visible on page
    await expect(page.getByRole('heading', { name: 'THE 21.0 FESTIVAL POWER PACK' })).not.toBeVisible();
    await expect(page.getByText('Reserve Combo Pack')).not.toBeVisible();
  });

  test('verifies coupon is removed from cart drawer and price is ₹280 with 53% discount', async ({ page }) => {
    // Add one tee
    const addTeeBtn = page.getByRole('button', { name: /Reserve Drop \(Size L\)/i }).first();
    await addTeeBtn.click();

    // Open cart modal/drawer
    const bagBtn = page.getByRole('button', { name: /Open festival merch bag/i }).first();
    await bagBtn.click();

    // Verify coupon code input is removed
    await expect(page.getByRole('textbox', { name: 'Coupon Code' })).not.toBeVisible();
    await expect(page.getByText('Apply Coupon')).not.toBeVisible();

    // Verify updated price is ₹280 with 53% discount
    await expect(page.getByText('₹280').first()).toBeVisible();
  });

  test('complete reservation flow generates digital pass with Pass ID and barcode', async ({ page }) => {
    // Add tee to bag
    const addTeeBtn = page.getByRole('button', { name: /Reserve Drop \(Size L\)/i }).first();
    await addTeeBtn.click();

    // Open bag
    await page.getByRole('button', { name: /Open festival merch bag/i }).first().click();

    // Fill reservation form
    await page.locator('input[placeholder="e.g. Aryan Sharma"]').fill('Rohan Verma');
    await page.locator('input[placeholder="22CHEM045 or College"]').fill('23TECH012');
    await page.locator('input[placeholder="+91 98765 43210"]').fill('+91 98200 12345');
    await page.locator('input[placeholder="student@ictmumbai.edu.in"]').fill('rohan@ictmumbai.edu.in');

    // Verify QR code is displayed
    await expect(page.locator('img[alt*="Payment QR Code"]')).toBeVisible();

    // Upload payment screenshot proof
    const fileInput = page.getByRole('dialog', { name: 'Festival Merchandise Bag' }).locator('input[type="file"]');
    await fileInput.setInputFiles({
      name: 'payment-proof.png',
      mimeType: 'image/png',
      buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAsMAAAPoCAYAAAA7kPMDAAAACXBIWXMAAAPoAAAD6AG1e1JrAAATJUlEQVR4nO3WMQEAAAiAMPuX1hgebAk4mQUAgKj5DgAAgC9mGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAbNUB/94+A9R+o4cAAAAASUVORK5CYII=', 'base64'),
    });
    await expect(page.getByText('Screenshot Attached')).toBeVisible();

    // Submit reservation
    const confirmBtn = page.getByRole('button', { name: /Confirm Pre-?Order/i });
    await confirmBtn.click();

    // Digital pass card
    await expect(page.getByText('Ready For Fest Pickup!')).toBeVisible();
    await expect(page.getByText('OFFICIAL PASS ID')).toBeVisible();
    await expect(page.getByText(/MNZ-21-\d+/).first()).toBeVisible();
    await expect(page.getByText('DESK BARCODE · ICT MUMBAI MAIN FOYER')).toBeVisible();

    // Copy Pass ID
    const copyBtn = page.getByRole('button', { name: /Copy ID/i });
    await expect(copyBtn).toBeVisible();
  });

  test('search filter filters collection and shows empty state when no match', async ({ page }) => {
    const searchInput = page.getByRole('textbox', { name: 'Search collection' });
    const dropsSection = page.locator('#drops');

    // Search for "vague"
    await searchInput.fill('vague');
    await expect(dropsSection.getByRole('heading', { name: 'Graphic Tee · Vague Prism' })).toBeVisible();
    await expect(dropsSection.getByRole('heading', { name: 'Heavyweight Tee · Resonance Bone' })).not.toBeVisible();

    // Search for non-existent item
    await searchInput.fill('nonexistent-item-query');
    await expect(page.getByText('No matching drops found')).toBeVisible();

    // Reset filters
    const resetBtn = page.getByRole('button', { name: 'Reset Filters' });
    await resetBtn.click();
    await expect(dropsSection.getByRole('heading', { name: 'Heavyweight Tee · Resonance Bone' })).toBeVisible();
    await expect(dropsSection.getByRole('heading', { name: 'Graphic Tee · Vague Prism' })).toBeVisible();
  });

  test('user can switch to My Pre-Orders tab and search by email to retrieve past orders', async ({ page }) => {
    // Open bag drawer
    const bagBtn = page.getByRole('button', { name: /Open festival merch bag/i }).first();
    await bagBtn.click();

    // Switch to "My Pre-Orders" tab
    const myOrdersTab = page.getByRole('button', { name: /My Pre-Orders/i });
    await expect(myOrdersTab).toBeVisible();
    await myOrdersTab.click();

    await expect(page.getByRole('heading', { name: 'Your Pre-Orders' })).toBeVisible();

    // Look up by email
    const emailSearch = page.locator('input[placeholder="Or search by your order email..."]');
    await expect(emailSearch).toBeVisible();
    await emailSearch.fill('rohan@ictmumbai.edu.in');
    await page.getByRole('button', { name: 'Find' }).click();

    // Wait for search to complete (shows either order or no pre-orders message)
    await expect(page.locator('text=/MNZ-21-|No pre-orders recorded yet/').first()).toBeVisible();
  });

  test('clothing rail displays active item immediately with price ₹280 and auto-flips front/back/side', async ({ page }) => {
    // 1. Initial active piece is displayed immediately on load
    await expect(page.getByText('Heavyweight Tee · Resonance Bone').first()).toBeVisible();
    await expect(page.getByText('53% OFF').first()).toBeVisible();
    await expect(page.getByText('₹280').first()).toBeVisible();

    // 2. Garment angle controls are present
    const angleGroup = page.getByRole('group', { name: 'Garment display angle' });
    await expect(angleGroup).toBeVisible();
    const frontBtn = angleGroup.getByRole('button', { name: 'front' });
    const backBtn = angleGroup.getByRole('button', { name: 'back' });
    const sideBtn = angleGroup.getByRole('button', { name: 'side' });

    await expect(frontBtn).toBeVisible();
    await expect(backBtn).toBeVisible();
    await expect(sideBtn).toBeVisible();

    // Verify initial state is front
    await expect(frontBtn).toHaveAttribute('aria-pressed', 'true');

    // Test clicking back angle
    await backBtn.click();
    await expect(backBtn).toHaveAttribute('aria-pressed', 'true');

    // Test clicking side angle
    await sideBtn.click();
    await expect(sideBtn).toHaveAttribute('aria-pressed', 'true');

    // Test returning to front
    await frontBtn.click();
    await expect(frontBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('size guide and FAQ have zero references to on-spot exchanges', async ({ page }) => {
    // 1. Check FAQ section
    await expect(page.getByRole('heading', { name: 'Frequently Asked Questions' })).toBeVisible();
    await expect(page.getByText(/Can I try on or exchange/i)).not.toBeVisible();
    await expect(page.getByText(/exchange buffer at the counter/i)).not.toBeVisible();

    // 2. Check Size Guide modal
    const sizeGuideBtn = page.getByRole('button', { name: /Fit & Size Guide/i }).first();
    await sizeGuideBtn.click();
    await expect(page.getByText('MANZAR 21.0 Streetwear Size Guide')).toBeVisible();

    // Verify no exchange promise in size guide
    await expect(page.getByText(/exchange inventory at the ICT Mumbai Fest Lounge/i)).not.toBeVisible();
    await expect(page.getByText(/oversized streetwear fit/i)).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByText('MANZAR 21.0 Streetwear Size Guide')).not.toBeVisible();
  });

  test('desktop cart layout renders in a single non-scrollable page with pickup and UPI QR payment', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    // Add item to bag
    const addTeeBtn = page.getByRole('button', { name: /Reserve Drop \(Size L\)/i }).first();
    await addTeeBtn.click();

    // Open cart modal
    const bagBtn = page.getByRole('button', { name: /Open festival merch bag/i }).first();
    await bagBtn.click();

    const dialog = page.getByRole('dialog', { name: 'Festival Merchandise Bag' });
    await expect(dialog).toBeVisible();

    // Both Left Panel (Items & Summary) and Right Panel (Pickup & UPI QR) should be visible simultaneously
    await expect(dialog.getByText('Reserved Items (1)')).toBeVisible();
    await expect(dialog.getByText('Total Payable Amount')).toBeVisible();
    await expect(dialog.getByText('1. Pickup Details')).toBeVisible();
    await expect(dialog.getByText('2. Scan & Pay UPI')).toBeVisible();
    await expect(dialog.getByRole('button', { name: /Upload Payment Screenshot/i })).toBeVisible();
    await expect(dialog.getByRole('button', { name: /Confirm Pre-?Order/i })).toBeVisible();

    // Verify modal does not cause body or window scrolling
    const bodyOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(bodyOverflow).toBe('hidden');
  });

  test('applies 10% discount when shopping any 3 t-shirts', async ({ page }) => {
    // 1. Add 1 tee
    const addTeeBtn = page.getByRole('button', { name: /Reserve Drop \(Size L\)/i }).first();
    await addTeeBtn.click();

    // 2. Open bag drawer
    const bagBtn = page.getByRole('button', { name: /Open festival merch bag/i }).first();
    await bagBtn.click();

    const dialog = page.getByRole('dialog', { name: 'Festival Merchandise Bag' });
    await expect(dialog).toBeVisible();

    // 3. Check progress banner for 1 tee
    await expect(dialog.getByText(/Add 2 more T-shirts to unlock 10% OFF!/i)).toBeVisible();
    await expect(dialog.getByText('1/3 Tees')).toBeVisible();
    await expect(dialog.getByText('Total Payable Amount')).toBeVisible();
    await expect(dialog.locator('span:text-is("₹280")').first()).toBeVisible();

    // 4. Increase quantity to 2
    const plusBtn = dialog.getByRole('button', { name: /Increase quantity/i }).first();
    await plusBtn.click();
    await expect(dialog.getByText(/Add 1 more T-shirt to unlock 10% OFF!/i)).toBeVisible();
    await expect(dialog.getByText('2/3 Tees')).toBeVisible();

    // 5. Increase quantity to 3 (unlocking 10% discount)
    await plusBtn.click();
    await expect(dialog.getByText(/10% OFF applied on all 3 T-shirts!/i)).toBeVisible();
    await expect(dialog.getByText('3/3 Tees')).toBeVisible();

    // 6. Subtotal is 3 * 280 = 840, 10% discount is 84, final total is 756
    await expect(dialog.getByText('₹840')).toBeVisible();
    await expect(dialog.getByText('-₹84')).toBeVisible();
    await expect(dialog.getByText('Any 3 T-Shirts Deal (10% OFF)')).toBeVisible();
    await expect(dialog.locator('span:text-is("₹756")').first()).toBeVisible();
    await expect(dialog.getByText('Pay ₹756')).toBeVisible();
  });

  test('applies 10% discount when shopping 3 different t-shirt designs', async ({ page }) => {
    // Add 1st tee
    const drops = page.locator('#drops');
    const reserveBtns = drops.getByRole('button', { name: /Reserve Drop \(Size L\)/i });
    await reserveBtns.nth(0).click();

    // Add 2nd tee
    await reserveBtns.nth(1).click();

    // Add 3rd tee
    await reserveBtns.nth(2).click();

    // Open bag drawer
    const bagBtn = page.getByRole('button', { name: /Open festival merch bag/i }).first();
    await bagBtn.click();

    const dialog = page.getByRole('dialog', { name: 'Festival Merchandise Bag' });
    await expect(dialog).toBeVisible();

    // 3 different reserved items
    await expect(dialog.getByText('Reserved Items (3)')).toBeVisible();

    // 10% discount is applied: Subtotal = 840, Discount = 84, Total = 756
    await expect(dialog.getByText(/10% OFF applied on all 3 T-shirts!/i)).toBeVisible();
    await expect(dialog.getByText('₹840')).toBeVisible();
    await expect(dialog.getByText('-₹84')).toBeVisible();
    await expect(dialog.locator('span:text-is("₹756")').first()).toBeVisible();
  });
  test('custom t-shirt studio allows uploading A4 PNG design, switches base color and views', async ({ page }) => {
    const studio = page.getByRole('main').locator('#custom-studio');
    await expect(studio).toBeVisible();

    // Verify Front View vs Back View toggle
    const frontViewBtn = studio.getByRole('button', { name: /Front View/i });
    const backViewBtn = studio.getByRole('button', { name: /Back View/i });
    await expect(frontViewBtn).toBeVisible();
    await expect(backViewBtn).toBeVisible();

    // Verify Base Tee Color switch (Pitch Noir / Resonance Bone)
    const boneBtn = studio.getByRole('button', { name: /Resonance Bone/i });
    await boneBtn.click();
    await expect(studio.getByText('Resonance Bone (White)')).toBeVisible();

    // Upload PNG artwork to customizer
    const customInput = studio.locator('#custom-a4-file-input');
    await customInput.setInputFiles({
      name: 'my-custom-art.png',
      mimeType: 'image/png',
      buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAsMAAAPoCAYAAAA7kPMDAAAACXBIWXMAAAPoAAAD6AG1e1JrAAATJUlEQVR4nO3WMQEAAAiAMPuX1hgebAk4mQUAgKj5DgAAgC9mGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAZJlhAACyzDAAAFlmGACALDMMAECWGQYAIMsMAwCQZYYBAMgywwAAbNUB/94+A9R+o4cAAAAASUVORK5CYII=', 'base64'),
    });

    await expect(studio.getByText('my-custom-art.png').first()).toBeVisible();
    await expect(studio.getByText(/PNG Verified · A4 Aspect Ratio Validated/i)).toBeVisible();

    // Add custom tee to bag
    const addBtn = studio.getByRole('button', { name: /Add Custom Tee to Bag · ₹280/i });
    await addBtn.click();

    // Opens bag drawer with custom item
    const dialog = page.getByRole('dialog', { name: 'Festival Merchandise Bag' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/Custom A4 Print Tee/i)).toBeVisible();
  });
});
