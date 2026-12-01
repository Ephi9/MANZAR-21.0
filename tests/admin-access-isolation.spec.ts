import { test, expect, type Page } from '@playwright/test';

function getAdminGateLocators(page: Page) {
  return {
    gateTitle: page.getByText(/Restricted Access • Admin Portal/i),
    secretariatHeading: page.getByText('Control Center & Secretariat Administration'),
    uidInput: page.locator('#admin-uid'),
    pwdInput: page.locator('#admin-pwd'),
    submitBtn: page.getByRole('button', { name: /Access Admin Console/i }),
  };
}

async function expectAdminGateVisible(page: Page) {
  const locators = getAdminGateLocators(page);
  await expect(locators.gateTitle).toBeVisible();
  await expect(locators.uidInput).toBeVisible();
  await expect(locators.pwdInput).toBeVisible();
}

async function loginAsAdmin(page: Page) {
  await page.goto('/admin', { waitUntil: 'domcontentloaded' });
  const { uidInput, pwdInput, submitBtn } = getAdminGateLocators(page);

  await uidInput.fill('admin@manzar21');
  await pwdInput.fill('ICTmumbai_26');
  await submitBtn.click();
  await expect(page.getByRole('heading', { name: 'Festival overview' })).toBeVisible({ timeout: 15000 });
}

test.describe('Strict Admin Access Isolation & UID/PWD Portal', () => {
  test('footer does not contain any Admin Portal navigation link', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
    await expect(footer.locator('a[href="/admin"]')).toHaveCount(0);
    await expect(footer.getByText('Admin Portal')).toHaveCount(0);
  });

  test('pre-register / login portal does not show Admin badge and blocks admin login', async ({ page }) => {
    await page.goto('/login');
    await page.waitForLoadState('domcontentloaded');

    // Badge should say "Official Delegate Portal", NOT "Attendee & Admin Portal"
    await expect(page.getByText('Attendee & Admin Portal')).toHaveCount(0);
    await expect(page.getByText('Official Delegate Portal')).toBeVisible();

    // Attempting to sign in with admin credentials on delegate portal fails with restriction message
    await page.locator('input[name="email"]').fill('admin@manzar21');
    await page.locator('input[name="password"]').fill('ICTmumbai_26');
    await page.locator('button[type="submit"]').click();

    await expect(
      page.getByText(/Admin sign-in is disabled on the delegate portal/i)
    ).toBeVisible({ timeout: 8000 });
  });

  test('navigating directly to /admin displays dedicated UID and PWD gate', async ({ page }) => {
    await page.goto('/admin');
    await page.waitForLoadState('domcontentloaded');

    const { secretariatHeading, submitBtn, uidInput, pwdInput } = getAdminGateLocators(page);
    await expectAdminGateVisible(page);
    await expect(secretariatHeading).toBeVisible();
    await expect(submitBtn).toBeVisible();

    // Test invalid credentials
    await uidInput.fill('wrong_admin');
    await pwdInput.fill('wrong_pwd');
    await submitBtn.click();

    await expect(page.getByText(/Invalid UID or PWD. Access denied./i)).toBeVisible({ timeout: 8000 });
  });

  test('authenticates with UID: admin@manzar21 and PWD: ICTmumbai_26 into full Admin Workspace', async ({ page }) => {
    await loginAsAdmin(page);

    await expect(page.getByRole('heading', { name: 'Festival overview' })).toBeVisible({ timeout: 15000 });
    await expect(page.getByText('Festival Management')).toBeVisible();
  });

  test('unauthenticated access to sub-route /admin/registrations redirects to /admin', async ({ page }) => {
    await page.context().clearCookies();
    await page.goto('/admin/registrations', { waitUntil: 'domcontentloaded' });

    await expect(page).toHaveURL(/\/admin$/);
    await expectAdminGateVisible(page);
  });

  test('admin can access Merchandise Orders console, verify KPIs, and switch between Ticket Payments and Merch', async ({ page }) => {
    await loginAsAdmin(page);

    // Navigate to Merchandise Orders console via sidebar link
    const merchNavBtn = page.getByRole('navigation', { name: 'Admin navigation' }).getByRole('link', { name: 'Merchandise', exact: true });
    await merchNavBtn.click();

    // Verify header and page content
    await expect(page.getByRole('heading', { name: /Merchandise Orders & Payment Proofs/i })).toBeVisible({ timeout: 10000 });
    await expect(page.getByText('Total Merch Revenue')).toBeVisible();
    await expect(page.getByText('Pending Review')).toBeVisible();
    await expect(page.getByRole('button', { name: /Export CSV/i })).toBeVisible();

    // Verify switcher navigation to Ticket Payments
    const ticketPaymentsTab = page.getByRole('link', { name: /Ticket Payments/i });
    await expect(ticketPaymentsTab).toBeVisible();
    await ticketPaymentsTab.click();

    await expect(page.getByRole('heading', { name: 'Payments' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Merchandise Orders & Proofs/i })).toBeVisible();
  });
});
