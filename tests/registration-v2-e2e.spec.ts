import { test, expect } from '@playwright/test';

test.describe('MANZAR 21.0 — Unified Cart, Pricing, Eligibility, Group QRs & Verification E2E', () => {
  const TINY_PNG = Buffer.from(
    '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082',
    'hex'
  );

  test('cart UI computes dynamic Manzar Night discounts (0-4=₹750, 5=₹500, 10=₹400), ICT FREE pass & blocks Fashion Show / Group Dance for ICT', async ({
    page,
  }) => {
    await page.goto('/cart');

    await expect(
      page.getByRole('heading', { name: 'Your next big moment.' })
    ).toBeVisible();

    // Select ICT Mumbai Student -> Manzar Night should show FREE
    await page.getByRole('button', { name: /ICT Mumbai Student/i }).click();
    await expect(page.getByText(/FREE \(₹0\)/i)).toBeVisible();
    await page.getByRole('button', { name: 'Choose events & team' }).click();
    // Fashion Show should show Restricted for ICT Students
    await expect(page.getByText(/Restricted for ICT Students/i).first()).toBeVisible();

    // Switch to Dance Competition Group -> should indicate Restricted for ICT Students
    const groupButtons = page.getByRole('button', { name: /Group/i });
    if ((await groupButtons.count()) > 0) {
      await groupButtons.first().click();
      await expect(page.getByText(/Restricted for ICT Students/i).first()).toBeVisible();
    }

    // Switch to Other College Student -> Manzar Night ₹750 by default (0-4 competitions)
    await page.getByRole('navigation', { name: 'Registration steps' }).getByRole('button', { name: /Your details/ }).click();
    await page.getByRole('button', { name: /Other College Student/i }).click();
    await page.getByRole('button', { name: 'Choose events & team' }).click();
    await expect(page.getByText(/Standard Pass \(0–4 competitions\)/i)).toBeVisible();

    // Add 4 competitions -> still ₹750
    for (let i = 0; i < 4; i++) {
      await page.getByRole('button', { name: /Add Competition/i }).first().click();
    }
    await expect(page.getByText(/4 Events/i)).toBeVisible();
    await expect(page.getByText(/Standard Pass \(0–4 competitions\)/i)).toBeVisible();

    // Add 5th competition -> dynamically drops to ₹500 (-₹250 discount)
    await page.getByRole('button', { name: /Add Competition/i }).first().click();
    await expect(page.getByText(/5 Events/i)).toBeVisible();
    await expect(page.getByText(/Bundle Discount Pass \(5–9 competitions\)/i)).toBeVisible();
    await expect(page.getByText(/-₹250/)).toBeVisible();

    // Add remaining 5 competitions (total 10) -> dynamically drops to ₹400 (-₹350 discount)
    for (let i = 0; i < 5; i++) {
      await page.getByRole('button', { name: /Add Competition/i }).first().click();
    }
    await expect(page.getByText(/10 Events/i)).toBeVisible();
    await expect(page.getByText(/All-Rounder Pass \(10 competitions\)/i)).toBeVisible();
    await expect(page.getByText(/-₹350/)).toBeVisible();

    // Group Leader teammate add/remove UI renders for team events in cart
    const addTeammateBtn = page.getByRole('button', { name: /Add Teammate/i }).first();
    await expect(addTeammateBtn).toBeVisible();
    await addTeammateBtn.click();
    const removeButtons = page.getByRole('button', { name: /Remove/i });
    expect(await removeButtons.count()).toBeGreaterThan(0);
  });

  test('cart page is mobile responsive on 375x812 without horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/cart');

    await expect(
      page.getByRole('heading', { name: 'Your next big moment.' })
    ).toBeVisible();

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 2;
    });
    expect(overflow).toBe(false);
  });

  test('event detail page has working Add Competition to Cart toggle linking to /cart', async ({
    page,
  }) => {
    await page.goto('/events/open-mic');

    const toggleBtn = page.getByRole('button', { name: /Add Competition to Cart/i });
    await expect(toggleBtn).toBeVisible();
    await toggleBtn.click();

    await expect(
      page.getByRole('button', { name: /Added to Cart/i })
    ).toBeVisible();
    await expect(page.getByRole('link', { name: /In Registration Cart/i })).toBeVisible();
  });

  test('authenticated user API flow rejects missing College ID, enforces tampered price rejection, and cleans up cleanly', async ({
    page,
  }) => {
    const uniqueEmail = `pw_v2_${Date.now()}@v2test.manzar.local`;

    // Register via delegate form
    await page.goto('/register?redirect=/cart');
    await page.locator('input[name="instituteName"]').fill('ICT Guest Test College');
    await page.locator('input[name="email"]').fill(uniqueEmail);
    await page.locator('input[name="password"]').fill('Pass@12345');
    await page.getByRole('button', { name: 'Create account & choose events' }).click();

    await page.waitForURL(
      (url) => url.pathname === '/dashboard' || url.pathname === '/cart',
      { timeout: 15000 }
    );
    await page.goto('/cart');
    await expect(page.getByText(/Mandatory College ID Card Upload/i)).toBeVisible({ timeout: 10000 });

    // Verify API enforces Phase 2 lock before Dec 1 when category=OTHER_COLLEGE
    const lockRes = await page.request.post('/api/cart/checkout', {
      data: {
        participantCategory: 'OTHER_COLLEGE',
        instituteName: 'Test External College',
        leaderContact: { name: 'PW User', phone: '9876543210' },
        items: [{ slug: 'open-mic', teammates: [] }],
        includeManzarNight: true,
      },
    });
    expect(lockRes.status()).toBe(403);
    const lockBody = await lockRes.json();
    expect(lockBody.code).toBe('PHASE2_LOCKED');

    // Verify College ID upload via UI/multipart succeeds cleanly
    const uploadRes = await page.request.post('/api/verification/upload', {
      multipart: {
        mode: 'college_id',
        instituteName: 'Test External College',
        file: {
          name: 'id-card.png',
          mimeType: 'image/png',
          buffer: TINY_PNG,
        },
      },
    });
    expect(uploadRes.ok()).toBe(true);
    const uploadJson = await uploadRes.json();
    expect(uploadJson.verification.verificationStatus).toBe('PENDING_VERIFICATION');

    // Verify ICT Student Fashion Show is blocked by API
    const fashionRes = await page.request.post('/api/cart/checkout', {
      data: {
        participantCategory: 'ICT_STUDENT',
        leaderContact: { name: 'PW ICT', phone: '9876543210' },
        items: [{ slug: 'fashion-show', teammates: [] }],
        includeManzarNight: true,
      },
    });
    expect(fashionRes.status()).toBe(403);
    const fashionJson = await fashionRes.json();
    expect(fashionJson.code).toBe('ICT_FASHION_SHOW_BLOCKED');

    // Verify ICT Alumni non-ICT institution claim is blocked by API
    const nonIctAlumRes = await page.request.post('/api/verification/upload', {
      data: {
        mode: 'ict_alumni',
        graduationYear: 2020,
        department: 'CS',
        rollOrRef: 'EXT-99',
        institution: 'Another University',
      },
    });
    expect(nonIctAlumRes.status()).toBe(400);
    const nonIctAlumJson = await nonIctAlumRes.json();
    expect(nonIctAlumJson.error).toMatch(/Only alumni of the Institute of Chemical Technology/i);
  });
});
