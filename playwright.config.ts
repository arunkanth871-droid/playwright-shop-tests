import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  retries: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    // On your Mac: your Chrome. On GitHub: Playwright's own Chromium.
    channel: process.env.CI ? undefined : 'chrome',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
});
