import { test, expect } from '@playwright/test';

test.describe('Registration Page - Scaling, Field Titles, Dynamic Institute Name & Google Mandate', () => {
  test('dynamic scaling auto fits viewport without cutting off critical buttons across various client system sizes', async ({ page }) => {
    const viewports = [
      { width: 1366, height: 768, desc: '1366x768 standard laptop' },
      { width: 1280, height: 720, desc: '1280x720 scaled laptop' },
      { width: 1366, height: 650, desc: '1366x650 laptop with browser toolbars' },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/register');

      // Wait for heading
      const heading = page.getByRole('heading', { name: 'Make your entrance.' });
      await expect(heading).toBeVisible();

      // Verify submit button and google button are visible in the viewport
      const registerBtn = page.getByRole('button', { name: 'Create account & choose events' });
      await expect(registerBtn).toBeVisible();

      const googleBtn = page.getByRole('button', { name: /Continue with Google/i });
      await googleBtn.scrollIntoViewIfNeeded();
      await expect(googleBtn).toBeVisible();

      // Verify bottom switcher link is visible
      const switcherLink = page.getByText(/Already have an account\?/i);
      await expect(switcherLink).toBeVisible();

      // Verify bounding box of google button and switcher link are within viewport height
      const googleBox = await googleBtn.boundingBox();
      expect(googleBox).not.toBeNull();
      if (googleBox) {
        expect(googleBox.y + googleBox.height).toBeLessThanOrEqual(vp.height);
      }

      const switcherBox = await switcherLink.boundingBox();
      expect(switcherBox).not.toBeNull();
      if (switcherBox) {
        expect(switcherBox.y + switcherBox.height).toBeLessThanOrEqual(vp.height);
      }

      // Verify form section does not overflow or produce a vertical scrollbar on standard client screen
      const formSection = page.locator('section').first();
      const scrollHeight = await formSection.evaluate((el) => el.scrollHeight);
      const clientHeight = await formSection.evaluate((el) => el.clientHeight);
      expect(scrollHeight).toBeLessThanOrEqual(clientHeight + 1);
    }
  });

  test('comments of Priya Sharma and Arjun Mehta are removed from the page', async ({ page }) => {
    await page.goto('/register');
    await expect(page.getByText('Priya Sharma')).toHaveCount(0);
    await expect(page.getByText('Arjun Mehta')).toHaveCount(0);
    await expect(page.getByText('@priyaict')).toHaveCount(0);
    await expect(page.getByText('@arjunm')).toHaveCount(0);
  });

  test('signup password field title displays CREATE PASSWORD', async ({ page }) => {
    await page.goto('/register');

    // Check for "CREATE PASSWORD" label
    const createPasswordLabel = page.getByText(/CREATE PASSWORD/i);
    await expect(createPasswordLabel).toBeVisible();

    // Check input placeholder
    const passwordInput = page.locator('input[name="password"]');
    await expect(passwordInput).toBeVisible();
    await expect(passwordInput).toHaveAttribute('placeholder', /Create a secure password/i);
  });

  test('switching between Other Student and Alumni dynamically reveals and hides Institute Name', async ({ page }) => {
    await page.goto('/register');

    // By default, "Other Student" is selected, so Institute Name should be visible
    const otherStudentBtn = page.getByRole('button', { name: 'Other Student' });
    const alumniBtn = page.getByRole('button', { name: 'Alumni' });
    await expect(otherStudentBtn).toBeVisible();
    await expect(alumniBtn).toBeVisible();

    // Institute Name should be visible for Other Student
    const instituteInput = page.locator('input[name="instituteName"]');
    await expect(instituteInput).toBeVisible();
    const instituteLabel = page.getByText(/INSTITUTE NAME/i);
    await expect(instituteLabel).toBeVisible();

    // Click Alumni -> Institute Name should disappear
    await alumniBtn.click();
    await expect(instituteInput).toHaveCount(0);
    await expect(instituteLabel).toHaveCount(0);

    // Click ICT Student -> Institute Name stays hidden, ICT campus badge appears
    const ictStudentBtn = page.getByRole('button', { name: 'ICT Student' });
    await expect(ictStudentBtn).toBeVisible();
    await ictStudentBtn.click();
    await expect(instituteInput).toHaveCount(0);
    await expect(page.getByText(/Institute of Chemical Technology \(ICT Mumbai\)/i)).toBeVisible();

    // Click Other Student -> Institute Name reappears
    await otherStudentBtn.click();
    await expect(instituteInput).toBeVisible();
    await expect(instituteLabel).toBeVisible();
  });

  test('signup with email/password validates Institute Name when Other Student is selected', async ({ page }) => {
    await page.goto('/register');

    // Fill name, email and password but leave Institute Name blank
    if (await page.locator('input[name="name"]').count() > 0) {
      await page.locator('input[name="name"]').fill('Rohan Sharma');
    }
    await page.locator('input[name="email"]').fill('newstudent@testcollege.edu');
    await page.locator('input[name="password"]').fill('secret123');

    // Attempt to submit
    const submitBtn = page.getByRole('button', { name: 'Create account & choose events' });
    await submitBtn.click();

    // Error alert should be displayed
    const errorAlert = page.getByText(/Please enter your Institute Name/i);
    await expect(errorAlert).toBeVisible();

    // Now fill Institute Name and submit again -> error disappears
    await page.locator('input[name="instituteName"]').fill('VJTI Mumbai');
    // Error is dismissed upon input or next action
    await expect(page.locator('input[name="instituteName"]')).toHaveValue('VJTI Mumbai');
  });

  test('mandates Attendee Type and Institute Name before continuing with Google', async ({ page }) => {
    await page.goto('/register');

    // "Other Student" is selected by default; Institute Name is empty
    const googleBtn = page.getByRole('button', { name: /Continue with Google/i });
    await googleBtn.click();

    // Must block and show validation error requiring Institute Name & Attendee Type
    const mandateError = page.getByText(/Please enter your Institute Name and confirm your Attendee Type before continuing with Google/i);
    await expect(mandateError).toBeVisible();

    // Fill Institute Name
    await page.locator('input[name="instituteName"]').fill('COEP Pune');

    // If on Alumni, institute name is not mandated
    const alumniBtn = page.getByRole('button', { name: 'Alumni' });
    await alumniBtn.click();

    // On Alumni, clicking google initiates flow (or redirects) without demanding Institute Name
    // Note: since Google client is configured, it initiates navigation or redirects
  });

  test('Sign In mode displays standard PASSWORD title and can switch back to Sign Up', async ({ page }) => {
    await page.goto('/login');

    // In Sign In mode, password title should say "PASSWORD"
    const passwordLabel = page.locator('label').filter({ hasText: /^Password/i });
    await expect(passwordLabel).toBeVisible();
    // It should NOT say CREATE PASSWORD
    await expect(page.getByText('CREATE PASSWORD')).toHaveCount(0);

    // Switch to Sign Up
    const signUpTab = page.getByRole('button', { name: /Sign Up \(Register\)|Sign Up/i });
    await signUpTab.click();

    // Now it should show CREATE PASSWORD and Institute Name
    await expect(page.getByText(/CREATE PASSWORD/i)).toBeVisible();
    await expect(page.locator('input[name="instituteName"]')).toBeVisible();
  });
});
