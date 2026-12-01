import { test, expect } from '@playwright/test';

test('payment mutations require authentication and event sync cannot mutate via GET', async ({ request }) => {
  expect((await request.get('/api/payments/manual')).status()).toBe(401);
  expect((await request.post('/api/payments/manual')).status()).toBe(401);
  expect((await request.post('/api/admin/payments/review', { data: {} })).status()).toBe(401);
  expect((await request.post('/api/cart/checkout', { data: {} })).status()).toBe(401);
  expect((await request.get('/api/sync-events')).status()).toBe(405);
});

test('registration cart renders without loading a payment gateway script', async ({ page }) => {
  const gatewayRequests: string[] = [];
  page.on('request', (request) => { if (request.url().includes('razorpay.com')) gatewayRequests.push(request.url()); });
  await page.goto('/cart');
  await expect(page.getByRole('heading', { name: 'Your next big moment.' })).toBeVisible();
  expect(gatewayRequests).toEqual([]);
});

test('UPI proof submission shows pending review, not confirmed tickets', async ({ page }) => {
  await page.route('**/api/cart/state', (route) => route.fulfill({ json: {
    authenticated: true,
    user: { id: 'test-user', name: 'Test Delegate', email: 'test@example.com', phone: '9876543210', participantCategory: 'ICT_STUDENT', verificationStatus: 'NOT_REQUIRED' },
    policy: { phase2Open: true, manzarNightBasePrice: 750, manzarNightFreeForIct: true, manzarNightTiers: [], ictBlockedSlugs: [], ictBlockedGroupDanceSlugs: [] },
    competitions: [], priorPaidCompetitions: 0, ownedCompetitionSlugs: [], hasManzarNightPass: false,
  } }));
  let submitted = false;
  await page.route('**/api/payments/manual', (route) => {
    if (route.request().method() === 'POST') { submitted = true; return route.fulfill({ json: { status: 'PROOF_SUBMITTED' } }); }
    return route.fulfill({ json: { instructions: { qrPath: '/images/competitions/bandwars.jpg', upiId: 'local-test@example' }, orders: [{ checkoutOrderId: '38979f2a-731d-4987-b62a-b2d8301b4582', orderNumber: 'LOCAL-TEST-ORDER', amount: '59', reviewState: submitted ? 'PROOF_SUBMITTED' : 'AWAITING_PROOF' }] } });
  });
  await page.goto('/cart');
  await expect(page.getByRole('heading', { name: 'Complete your registration' })).toBeVisible();
  await page.getByLabel(/UPI transaction reference/).fill('TEST123456');
  await page.getByLabel(/Payment screenshot/).setInputFiles({ name: 'proof.png', mimeType: 'image/png', buffer: Buffer.from('89504e470d0a1a0a', 'hex') });
  await page.getByRole('button', { name: 'Submit proof for review' }).click();
  await expect(page.getByRole('status').filter({ hasText: /Proof submitted/ })).toBeVisible();
  await expect(page.getByText(/Registration Confirmed \(/)).toHaveCount(0);
  expect(submitted).toBe(true);
});
