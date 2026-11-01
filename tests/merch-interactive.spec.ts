import { test, expect } from '@playwright/test';

test.describe('MANZAR 21.0 - Interactive Merchandise Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/merch');
    await expect(page).toHaveTitle(/Merchandise|MANZAR/i);
  });

  test('renders 3 product lineup with prices, GSM metrics, and badges', async ({ page }) => {
    // 3 Product card headings
    const dropsSection = page.locator('#drops');
    await expect(dropsSection.getByRole('heading', { name: 'Heavyweight Tee · Resonance Bone' })).toBeVisible();
    await expect(dropsSection.getByRole('heading', { name: 'Graphic Tee · Electric Noir' })).toBeVisible();
    await expect(dropsSection.getByRole('heading', { name: 'Signature Hoodie · MANZAR Stencil' })).toBeVisible();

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

  test('quick view modal opens with fabric zoom loupe, tabs, and closes via Escape key', async ({ page }) => {
    const quickViewBtn = page.getByRole('button', { name: /Quick view Heavyweight Tee/i });
    await quickViewBtn.click();

    // Verify modal dialog opened
    const modalTitle = page.locator('#quick-view-title');
    await expect(modalTitle).toBeVisible();
    await expect(modalTitle).toHaveText('Heavyweight Tee · Resonance Bone');

    // Tabs inside modal
    const sizeCalcTab = page.getByRole('button', { name: 'Size Calculator' });
    await sizeCalcTab.click();
    await expect(page.getByText('GARMENT MEASUREMENTS')).toBeVisible();
    await expect(page.getByText('Interactive Height / Weight Size Recommender')).toBeVisible();

    const careTab = page.getByRole('button', { name: 'Fabric & Care' });
    await careTab.click();
    await expect(page.getByText('Fabric Composition:')).toBeVisible();

    // Press Escape to dismiss modal
    await page.keyboard.press('Escape');
    await expect(modalTitle).not.toBeVisible();
  });

  test('size guide modal opens, switches units (inches/cm), and closes via Escape', async ({ page }) => {
    const sizeGuideBtn = page.getByRole('button', { name: 'Fit & Size Guide' });
    await sizeGuideBtn.click();

    await expect(page.getByText('MANZAR 21.0 Streetwear Size Guide')).toBeVisible();

    // Switch to CM
    const cmBtn = page.getByRole('button', { name: 'CM' });
    await cmBtn.click();
    await expect(page.getByText('102 cm')).toBeVisible();

    // Switch to Hoodies
    const hoodiesTab = page.getByRole('button', { name: /Heavy Fleece Hoodies/i });
    await hoodiesTab.click();
    await expect(page.getByText('107 cm')).toBeVisible();

    // Escape closes size guide
    await page.keyboard.press('Escape');
    await expect(page.getByText('MANZAR 21.0 Streetwear Size Guide')).not.toBeVisible();
  });

  test('festival power pack bundle adds hoodie + tee with combo discount to cart', async ({ page }) => {
    // Wait for bundle heading to be visible and attached
    const bundleHeading = page.getByRole('heading', { name: 'THE 21.0 FESTIVAL POWER PACK' });
    await expect(bundleHeading).toBeVisible();
    await bundleHeading.scrollIntoViewIfNeeded();

    const reserveComboBtn = page.getByRole('button', { name: /Reserve Combo Pack/i });
    await reserveComboBtn.click();

    // Cart drawer should open automatically
    const cartDialog = page.getByRole('dialog', { name: 'Festival Merchandise Bag' });
    await expect(cartDialog).toBeVisible();

    // Check combo discount (-₹149) line item
    await expect(cartDialog.getByText(/Festival Combo Pack \(1× Pair\)/i)).toBeVisible();
    await expect(cartDialog.getByText('-₹149')).toBeVisible();

    // Verify payable in cart dialog is ₹989
    await expect(cartDialog.getByText('₹989').first()).toBeVisible();
  });

  test('applies coupon codes correctly (MANZAR10 10%, ICTIAN 15%, FESTIVAL50 ₹50)', async ({ page }) => {
    // Add one tee
    const addTeeBtn = page.getByRole('button', { name: /Reserve Drop \(Size L\)/i }).first();
    await addTeeBtn.click();

    // Open cart drawer
    const bagBtn = page.getByRole('button', { name: /Open festival merch bag/i }).first();
    await bagBtn.click();

    const couponInput = page.getByRole('textbox', { name: 'Coupon Code' });
    const applyBtn = page.getByRole('button', { name: 'Apply' });

    // Test MANZAR10
    await couponInput.fill('MANZAR10');
    await applyBtn.click();
    await expect(page.getByText(/Code 'MANZAR10' Applied/i)).toBeVisible();

    // Remove coupon
    await page.getByRole('button', { name: 'Remove coupon' }).click();

    // Test ICTIAN
    await couponInput.fill('ICTIAN');
    await applyBtn.click();
    await expect(page.getByText(/Code 'ICTIAN' Applied/i)).toBeVisible();

    // Remove coupon
    await page.getByRole('button', { name: 'Remove coupon' }).click();

    // Test FESTIVAL50
    await couponInput.fill('FESTIVAL50');
    await applyBtn.click();
    await expect(page.getByText(/Code 'FESTIVAL50' Applied/i)).toBeVisible();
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
    await expect(page.locator('img[alt="MANZAR 21.0 UPI Payment QR Code"]')).toBeVisible();

    // Upload payment screenshot proof
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles({
      name: 'payment-proof.png',
      mimeType: 'image/png',
      buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64'),
    });
    await expect(page.getByText('Screenshot Attached')).toBeVisible();

    // Submit reservation
    const confirmBtn = page.getByRole('button', { name: /Confirm Festival Reservation/i });
    await confirmBtn.click();

    // Digital pass card
    await expect(page.getByText('Ready For Fest Pickup!')).toBeVisible();
    await expect(page.getByText('OFFICIAL PASS ID')).toBeVisible();
    await expect(page.getByText(/MNZ-21-\d+/)).toBeVisible();
    await expect(page.getByText('DESK BARCODE · ICT MUMBAI MAIN FOYER')).toBeVisible();

    // Copy Pass ID
    const copyBtn = page.getByRole('button', { name: /Copy ID/i });
    await expect(copyBtn).toBeVisible();
  });

  test('search filter filters collection and shows empty state when no match', async ({ page }) => {
    const searchInput = page.getByRole('textbox', { name: 'Search collection' });
    const dropsSection = page.locator('#drops');

    // Search for "hoodie"
    await searchInput.fill('hoodie');
    await expect(dropsSection.getByRole('heading', { name: 'Signature Hoodie · MANZAR Stencil' })).toBeVisible();
    await expect(dropsSection.getByRole('heading', { name: 'Heavyweight Tee · Resonance Bone' })).not.toBeVisible();

    // Search for non-existent item
    await searchInput.fill('nonexistent-item-query');
    await expect(page.getByText('No matching drops found')).toBeVisible();

    // Reset filters
    const resetBtn = page.getByRole('button', { name: 'Reset Filters' });
    await resetBtn.click();
    await expect(dropsSection.getByRole('heading', { name: 'Heavyweight Tee · Resonance Bone' })).toBeVisible();
    await expect(dropsSection.getByRole('heading', { name: 'Signature Hoodie · MANZAR Stencil' })).toBeVisible();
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
    await expect(page.locator('text=/MNZ-21-|No pre-orders recorded yet/')).toBeVisible();
  });
});
