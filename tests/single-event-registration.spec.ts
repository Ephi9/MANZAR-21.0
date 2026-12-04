import { test, expect } from '@playwright/test';
test.use({ launchOptions: { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] } });

test('event registration uses account details and submits only the chosen event with ID', async ({ page }) => {
  await page.route('**/api/auth/session', route => route.fulfill({ json: { user: null } }));
  await page.route('**/api/payments/manual', route => route.fulfill({ json: { orders: [], instructions: null } }));
  await page.route('**/api/cart/state', route => route.fulfill({ json: {
    authenticated: true,
    user: { id: 'delegate', name: 'Test Delegate', email: 'delegate@example.com', phone: '9876543210', participantCategory: 'ICT_STUDENT', verificationStatus: 'VERIFIED' },
    competitions: [{ id: 'open-mic', slug: 'open-mic', title: 'Open Mic', registrationFee: 49, minTeamSize: 1, maxTeamSize: 1, isTeamEvent: false, hasDualTracks: false, feeLabel: '₹49' }],
    policy: { phase2Open: true, manzarNightBasePrice: 750, manzarNightFreeForIct: true, manzarNightTiers: [{ minPaidCompetitions: 0, price: 750 }] },
    ownedCompetitionSlugs: [], priorPaidCompetitions: 0, hasManzarNightPass: false,
  } }));
  await page.route('**/api/verification/upload', route => route.fulfill({ json: { proofId: 'proof-owned-by-delegate' } }));
  let submitted = false;
  await page.route('**/api/cart/checkout', async route => {
    const body = route.request().postDataJSON();
    expect(body.items).toHaveLength(1);
    expect(body.items[0].slug).toBe('open-mic');
    expect(body.items[0].customFormData.proofId).toBe('proof-owned-by-delegate');
    expect(body.leaderContact).toEqual({ name: 'Test Delegate', phone: '9876543210' });
    expect(body.includeManzarNight).toBe(false);
    expect(body.clientExpectedTotal).toBe(49);
    submitted = true;
    await route.fulfill({ json: { status: 'PAYMENT_REQUIRED' } });
  });
  await page.goto('/cart?event=open-mic');
  await expect(page.getByRole('heading', { name: 'Open Mic registration' })).toHaveClass('sr-only');
  await expect(page.locator('#leader-name')).toHaveValue('Test Delegate');
  await expect(page.getByText('Account email: delegate@example.com')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add Competition' })).toHaveCount(0);
  await page.getByLabel('Your ID proof').setInputFiles({ name: 'id.png', mimeType: 'image/png', buffer: Buffer.from('89504e470d0a1a0a', 'hex') });
  await expect(page.getByText('ID proof uploaded.', { exact: true })).toBeVisible();
  await page.context().grantPermissions(['camera']);
  await page.getByRole('button', { name: 'Take photo' }).click();
  await expect(page.getByLabel('Your ID proof camera preview')).toBeVisible();
  await expect.poll(() => page.locator('video').evaluate((node: HTMLVideoElement) => node.videoWidth)).toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Capture photo', exact: true }).click();
  await expect(page.getByLabel('Your ID proof camera preview')).toHaveCount(0);
  await page.getByRole('button', { name: 'Continue to participation & team' }).click();
  await page.getByRole('button', { name: 'Review registration', exact: true }).click();
  await page.getByRole('button', { name: 'Continue to UPI' }).click();
  await expect.poll(() => submitted).toBe(true);
});
