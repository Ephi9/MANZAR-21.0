import { test, expect } from '@playwright/test';

test.describe('Strict Admin Access Isolation & UID/PWD Portal', () => {
  test('footer does not contain any Admin Portal navigation link', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    // Verify footer exists
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();

    // Verify "Admin Portal" link is completely removed
    const adminLink = footer.locator('a[href="/admin"]');
    await expect(adminLink).toHaveCount(0);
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

    // Verify error notification
    await expect(
      page.getByText(/Admin sign-in is disabled on the delegate portal/i)
    ).toBeVisible({ timeout: 8000 });
  });

  test('navigating directly to /admin displays dedicated UID and PWD gate', async ({ page }) => {
    // Navigate directly to /admin without an admin session
    await page.goto('/admin');
    await page.waitForLoadState('domcontentloaded');

    // Expect the dedicated AdminAuthGate to render
    await expect(page.getByText(/Restricted Access • Admin Portal/i)).toBeVisible();
    await expect(page.getByText('Control Center & Secretariat Administration')).toBeVisible();

    const uidInput = page.locator('#admin-uid');
    const pwdInput = page.locator('#admin-pwd');
    const submitBtn = page.getByRole('button', { name: /Access Admin Console/i });

    await expect(uidInput).toBeVisible();
    await expect(pwdInput).toBeVisible();
    await expect(submitBtn).toBeVisible();

    // Test invalid credentials
    await uidInput.fill('wrong_admin');
    await pwdInput.fill('wrong_pwd');
    await submitBtn.click();

    await expect(page.getByText(/Invalid UID or PWD. Access denied./i)).toBeVisible({ timeout: 8000 });
  });

  test('authenticates with UID: admin@manzar21 and PWD: ICTmumbai_26 into full Admin Workspace', async ({ page }) => {
    await page.goto('/admin', { waitUntil: 'domcontentloaded' });

    const uidInput = page.locator('#admin-uid');
    const pwdInput = page.locator('#admin-pwd');
    const submitBtn = page.getByRole('button', { name: /Access Admin Console/i });

    await uidInput.fill('admin@manzar21');
    await pwdInput.fill('ICTmumbai_26');
    await submitBtn.click();

    // Should authenticate and reveal the admin shell and dashboard
    await expect(page.getByText('Total Registrations')).toBeVisible({ timeout: 15000 });
    await expect(page.getByText('Festival Management')).toBeVisible();
  });

  test('unauthenticated access to sub-route /admin/registrations redirects to /admin', async ({ page }) => {
    // New incognito context without cookies
    await page.context().clearCookies();
    await page.goto('/admin/registrations', { waitUntil: 'domcontentloaded' });

    // Middleware redirects to /admin and shows UID/PWD gate
    await expect(page).toHaveURL(/\/admin$/);
    await expect(page.getByText(/Restricted Access • Admin Portal/i)).toBeVisible();
    await expect(page.locator('#admin-uid')).toBeVisible();
    await expect(page.locator('#admin-pwd')).toBeVisible();
  });

  test('admin can access Merchandise Orders console, verify KPIs, and switch between Ticket Payments and Merch', async ({ page }) => {
    await page.goto('/admin', { waitUntil: 'domcontentloaded' });

    const uidInput = page.locator('#admin-uid');
    const pwdInput = page.locator('#admin-pwd');
    const submitBtn = page.getByRole('button', { name: /Access Admin Console/i });

    await uidInput.fill('admin@manzar21');
    await pwdInput.fill('ICTmumbai_26');
    await submitBtn.click();

    await expect(page.getByText('Festival Management')).toBeVisible({ timeout: 15000 });

    // Navigate to Merchandise Orders console via sidebar link
    const merchNavBtn = page.getByRole('link', { name: 'Merchandise Orders' });
    await merchNavBtn.click();

    // Verify header and page content
    await expect(page.getByRole('heading', { name: /Merchandise Orders & Payment Proofs/i })).toBeVisible();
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
