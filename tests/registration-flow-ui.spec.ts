import { expect, test, type Page } from '@playwright/test';
import QRCode from 'qrcode';

const competitions = [
  { id: 'open-mic', slug: 'open-mic', title: 'Open Mic', category: 'Literary & Open Mic', registrationFee: 100, isTeamEvent: false, minTeamSize: 1, maxTeamSize: 1, participationLabel: 'Individual', feeLabel: '₹100', hasDualTracks: false, ictBlocked: false, ictGroupBlocked: false },
  { id: 'bandwars', slug: 'bandwars', title: 'Bandwars', category: 'Music & Bandwars', registrationFee: 200, isTeamEvent: true, minTeamSize: 3, maxTeamSize: 7, participationLabel: '3–7 members', feeLabel: '₹200', hasDualTracks: false, ictBlocked: false, ictGroupBlocked: false },
];
const tinyPng = Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082', 'hex');
const pendingOrder = { checkoutOrderId: '38979f2a-731d-4987-b62a-b2d8301b4582', orderNumber: 'LOCAL-123', amount: '100', reviewState: 'AWAITING_PROOF' };

async function mockRegistration(page: Page, authenticated = true) {
  const qr = await QRCode.toBuffer('upi://pay?pa=local-test@example&am=100&cu=INR');
  await page.route('**/local-test-upi.png', route => route.fulfill({ contentType: 'image/png', body: qr }));
  await page.route('**/api/auth/session', route => route.fulfill({ json: { user: null } }));
  await page.route('**/api/cart/state', route => route.fulfill({ json: {
    authenticated,
    user: authenticated ? { id: 'local-user', name: 'Local Delegate', email: 'local@example.com', phone: '9876543210', participantCategory: 'ICT_STUDENT', verificationStatus: 'VERIFIED' } : null,
    competitions,
    policy: { phase2Open: true, manzarNightBasePrice: 750, manzarNightFreeForIct: true, manzarNightTiers: [{ minPaidCompetitions: 0, price: 750 }], ictBlockedSlugs: [], ictBlockedGroupDanceSlugs: [] },
    priorPaidCompetitions: 0, ownedCompetitionSlugs: [], hasManzarNightPass: false,
  } }));
  await page.route('**/api/payments/manual', route => route.fulfill({ json: { instructions: null, orders: [] } }));
}

for (const width of [1440, 390, 320]) {
  test(`registration stages retain details and roster at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await mockRegistration(page);
    await page.goto('/cart?event=bandwars');
    await expect(page).toHaveURL(/\/cart\?event=bandwars/);
    await expect(page.getByRole('navigation', { name: 'Registration steps' })).toBeVisible();
    await expect(page.getByLabel('Your ID proof')).toBeVisible();
    await page.getByLabel('Full Name / Team Leader').fill('Updated Delegate');
    await page.getByRole('button', { name: 'Continue to participation & team' }).click();
    await expect(page.getByRole('heading', { name: 'Your crew' })).toBeVisible();
    await page.getByLabel('Bandwars team name').fill('The Locals');
    await page.getByLabel('Bandwars teammate 2 full name').fill('Teammate Two');
    await page.getByRole('button', { name: 'Add Teammate' }).click();
    await expect(page.getByLabel('Bandwars teammate 4 full name')).toBeVisible();
    await page.getByRole('button', { name: 'Review registration' }).click();
    await expect(page.getByRole('heading', { name: 'One last look.' })).toBeVisible();
    await expect(page.getByText('The Locals · 4 members')).toBeVisible();
    await expect(page.getByText('Updated Delegate', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Edit participation & team' }).click();
    await expect(page.getByLabel('Bandwars teammate 2 full name')).toHaveValue('Teammate Two');
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath('registration-events.png'), fullPage: true });
  });
}

for (const width of [1280, 390]) {
test(`paid checkout and proof review at ${width}px`, async ({ page }, testInfo) => {
  await page.setViewportSize({ width, height: 900 });
  await mockRegistration(page);
  let created = false;
  let submitted = false;
  await page.route('**/api/payments/manual', route => {
    if (route.request().method() === 'POST') {
      expect(route.request().postDataBuffer()?.toString()).toContain('LOCAL-UTR-123456');
      submitted = true;
      return route.fulfill({ json: { status: 'PROOF_SUBMITTED' } });
    }
    return route.fulfill({ json: { instructions: { qrPath: '/local-test-upi.png', upiId: 'local-test@example' }, orders: created ? [{ ...pendingOrder, reviewState: submitted ? 'PROOF_SUBMITTED' : 'AWAITING_PROOF' }] : [] } });
  });
  await page.route('**/api/cart/checkout', async route => {
    expect(route.request().postDataJSON().clientExpectedTotal).toBe(100);
    created = true;
    await route.fulfill({ json: { status: 'PAYMENT_REQUIRED', orderNumber: 'LOCAL-123' } });
  });
  await page.goto('/cart?event=open-mic');
  await page.getByRole('button', { name: 'Choose events & team' }).click();
  await page.getByRole('button', { name: 'Review registration' }).click();
  await page.getByRole('button', { name: 'Continue to UPI · ₹100' }).click();
  await expect(page.getByRole('heading', { name: 'Complete your registration' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Registration steps' })).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole('link', { name: 'Open UPI app' })).toHaveAttribute('href', /am=100/);
  await page.getByLabel('UPI transaction reference (UTR)').fill('LOCAL-UTR-123456');
  await page.getByLabel(/Payment screenshot/).setInputFiles({ name: 'local-proof.png', mimeType: 'image/png', buffer: tinyPng });
  await expect(page.getByRole('img', { name: 'Selected payment screenshot preview' })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('upi-payment.png'), fullPage: true });
  await page.getByRole('button', { name: 'Submit proof for review' }).click();
  await expect(page.getByRole('heading', { name: 'Your payment is under review' })).toBeVisible();
  await expect(page.getByRole('status').filter({ hasText: /Please don’t pay again/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Submit proof for review' })).toHaveCount(0);
  await expect(page.getByText(/Registration Confirmed/)).toHaveCount(0);
  expect(submitted).toBe(true);
});
}

test('account entry is readable and keyboard usable on desktop and small phones', async ({ page }, testInfo) => {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/register?redirect=/cart');
    await expect(page.getByRole('heading', { name: 'Make your entrance.' })).toBeVisible();
    await page.getByLabel('Email', { exact: true }).fill('local@example.com');
    await page.getByLabel('Create password', { exact: true }).fill('Local-test-123');
    await page.getByRole('button', { name: 'Show password', exact: true }).click();
    await expect(page.getByLabel('Create password', { exact: true })).toHaveAttribute('type', 'text');
    await page.getByRole('button', { name: 'Hide password', exact: true }).click();
    await page.getByRole('button', { name: 'ICT Student', exact: true }).click();
    await expect(page.getByRole('button', { name: 'ICT Student', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Continue with Google' }).scrollIntoViewIfNeeded();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`account-${width}.png`), fullPage: true });
  }
});

test('free checkout issues passes and missing payment configuration never invents a QR', async ({ page }) => {
  await mockRegistration(page);
  await page.route('**/api/cart/checkout', route => {
    expect(route.request().postDataJSON().clientExpectedTotal).toBe(0);
    return route.fulfill({ json: { status: 'CONFIRMED', orderNumber: 'LOCAL-FREE', tickets: [{ ticketId: 'local-ticket', ticketCode: 'LOCAL-PASS', participantEmail: 'local@example.com', eventTitle: 'Manzar Night' }] } });
  });
  await page.goto('/cart');
  await page.getByRole('button', { name: 'Choose events & team' }).click();
  await page.getByRole('button', { name: 'Review registration' }).click();
  await page.getByRole('button', { name: 'Confirm Free Registration' }).click();
  await expect(page.getByRole('heading', { name: 'Registration Confirmed (LOCAL-FREE)' })).toBeVisible();
  await page.route('**/api/payments/manual', route => route.fulfill({ json: { instructions: null, orders: [pendingOrder] } }));
  await page.reload();
  await expect(page.getByText(/Registration UPI details aren’t available/)).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open UPI app' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Submit proof for review' })).toHaveCount(0);
});

test('failed checkout retains the cart and a rejected proof can be retried without paying again', async ({ page }) => {
  await mockRegistration(page);
  await page.route('**/api/cart/checkout', route => route.fulfill({ status: 400, json: { error: 'Check your team details.' } }));
  await page.goto('/cart?event=open-mic');
  await page.getByRole('button', { name: 'Choose events & team' }).click();
  await page.getByRole('button', { name: 'Review registration' }).click();
  await page.getByRole('button', { name: 'Continue to UPI · ₹100' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Check your team details.' })).toHaveText('Check your team details.');
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('manzar_registration_cart_v21')!).items.length)).toBe(1);
  await page.route('**/api/payments/manual', route => route.fulfill({ json: {
    instructions: { qrPath: '/local-test-upi.png', upiId: 'local-test@example' },
    orders: [{ ...pendingOrder, reviewState: 'REJECTED', reason: 'UTR not found' }],
  } }));
  await page.reload();
  await expect(page.getByText(/Previous proof rejected: UTR not found/)).toBeVisible();
  await expect(page.getByText(/don’t pay again/).first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Submit proof for review' })).toBeVisible();
});
