import { test, expect } from '@playwright/test';

const COMPETITION_CHECKS = [
  {
    slug: 'bandwars',
    title: 'Bandwars',
    mustContain: ['3–7 members', '1 GB', '7 minutes', '15 minutes', 'Avanish Shelke', 'Soham Ghule', 'TBA'],
  },
  {
    slug: 'open-mic',
    title: 'Open Mic',
    mustContain: ['₹59', '2–3 minutes', '5 minutes', '100', 'Shreya Kore', 'Tanmay Laddhad'],
    hasTable: true,
  },
  {
    slug: 'fashion-show',
    title: 'Fashion Show',
    mustContain: ['7–15 members', '36 hours', '8–10 minutes', 'Best Walk — Male', 'Best Walk — Female', 'Nimish Tekade', 'Karina Chaudhari', 'TBA per group'],
  },
  {
    slug: 'street-dance-battle',
    title: 'Street Dance Battle',
    mustContain: ['Solo Dance Battle', 'Group Dance Battle', '60–90 seconds', '2–3 minutes', 'Jassik Bamra', 'Aditi Mishra'],
  },
  {
    slug: 'belladonna-pageant',
    title: 'Belladonna',
    mustContain: ['Crowned by Confidence', 'Evening gown', '6–7 minutes', 'Shambhavi Fatode'],
  },
  {
    slug: 'dance-competition',
    title: 'Dance Competition',
    mustContain: ['Solo Dance', 'Group Dance', '2 minutes 30 seconds', '5–20 members', 'Siddhi Agrawal', 'Shubham Pagariya'],
  },
  {
    slug: 'mingle-matrix',
    title: 'Mingle Matrix',
    mustContain: ['Interactive social game', '3 minutes', '4, 5, or 6', 'Soumya Naidu', 'Jonna Omkar'],
  },
  {
    slug: 'instrumentals',
    title: 'Instrumentals',
    mustContain: ['landscape mode', 'tanpura', 'One instrumental accompanist', 'TBA'],
  },
  {
    slug: 'cine-maa',
    title: 'Cine-Maa',
    mustContain: [
      '₹49',
      '₹10,000',
      '31 December',
      '6 January',
      '8 January',
      '10 January',
      'KV Auditorium',
      'Before It Goes Off',
      'A Trip That Got Side-Tracked',
      'Walking the Long Way Back',
      'Lost Signal at 11:42 PM',
      '2–3 minutes',
      '1–2 minutes',
      'Samyak Lokhande',
      'Subodh Agrawal',
    ],
    mustNotContain: ['15,000', '15000'],
  },
  {
    slug: 'e-clash',
    title: 'E-Clash',
    mustContain: ['Details available soon', 'TBA'],
  },
];

test.describe('MANZAR 21.0 Events Rulebook & Responsive QA', () => {
  test('homepage lists all 10 competitions and links to /events', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');
    for (const comp of COMPETITION_CHECKS) {
      await expect(page.locator(`#events-section a[href="/events/${comp.slug}"]`).first()).toBeVisible();
    }
    expect(errors).toEqual([]);
  });

  test('/events renders all 10 MANZAR 21.0 competitions cleanly with search & category filters', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));

    await page.goto('/events');
    for (const comp of COMPETITION_CHECKS) {
      const links = page.locator(`a[href="/events/${comp.slug}"]`);
      await expect(links).toHaveCount(1);
      await expect(links.first()).toContainText(comp.title);
    }

    // Verify search filters cleanly to Cine-Maa
    const searchInput = page.getByRole('searchbox', { name: /Search events/i });
    await searchInput.fill('Cine-Maa');
    await expect(page.locator('a[href="/events/cine-maa"]')).toBeVisible();
    await expect(page.locator('a[href="/events/bandwars"]')).toHaveCount(0);

    // Clear search and test category filter
    await searchInput.fill('');
    const filmFilter = page.getByRole('button', { name: 'Film & Cinema' });
    await filmFilter.click();
    await expect(page.locator('a[href="/events/cine-maa"]')).toBeVisible();

    expect(errors).toEqual([]);
  });

  for (const comp of COMPETITION_CHECKS) {
    test(`event detail page /events/${comp.slug} renders accurate rulebook details and working CTA`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      const res = await page.goto(`/events/${comp.slug}`);
      expect(res?.status()).toBeLessThan(400);

      await expect(page.getByRole('heading', { level: 1, name: comp.title })).toBeVisible();

      const bodyText = await page.locator('body').innerText();
      const bodyLower = bodyText.toLowerCase();
      for (const snippet of comp.mustContain) {
        expect(bodyLower).toContain(snippet.toLowerCase());
      }

      if (comp.mustNotContain) {
        for (const forbidden of comp.mustNotContain) {
          expect(bodyText).not.toContain(forbidden);
        }
      }

      if (comp.hasTable) {
        const table = page.locator('table').first();
        await expect(table).toBeVisible();
        await expect(table.locator('th[scope="col"]')).toHaveCount(2);
      }

      // Check Registration CTA and Back to Events link
      const regLink = page.getByRole('link', { name: new RegExp(`Register for ${comp.title}`, 'i') });
      await expect(regLink).toHaveAttribute('href', `/register/${comp.slug}`);

      const backLink = page.getByRole('link', { name: /Back to Events/i });
      await expect(backLink).toHaveAttribute('href', '/events');

      expect(errors).toEqual([]);
    });
  }

  test('mobile, tablet, and desktop layouts have no horizontal overflow across event pages', async ({ page }) => {
    const viewports = [
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1440, height: 900 },
    ];
    const routes = ['/events', '/events/open-mic', '/events/cine-maa', '/events/dance-competition'];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      for (const route of routes) {
        await page.goto(route);
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth + 1);
      }
    }
  });

  test('/register/cine-maa registration route works cleanly', async ({ page }) => {
    const res = await page.goto('/register/cine-maa');
    expect(res?.status()).toBeLessThan(400);
    await expect(page.getByRole('heading', { level: 1, name: /Cine-Maa/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Register for Competitions/i })).toBeVisible();
  });
});
