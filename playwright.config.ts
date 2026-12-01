import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_TEST_BASE_URL || 'http://localhost:3000';
const testURL = new URL(baseURL);
if (!['localhost', '127.0.0.1', '[::1]'].includes(testURL.hostname)) {
  throw new Error('E2E tests must target an isolated local server, never production.');
}

export default defineConfig({
  testDir: './tests',
  testIgnore: '**/unit/**',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  timeout: 60 * 1000,
  reporter: 'list',
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: `node ./node_modules/next/dist/bin/next start -p ${testURL.port || '3000'}`,
    cwd: __dirname,
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120 * 1000,
  },
});

