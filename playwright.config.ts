import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 60_000,

  fullyParallel: false,

  reporter: [
    ['html', { open: 'always' }],
    ['list'],
  ],

  use: {
    headless: false,
    screenshot: 'on',
    video: 'on',
    trace: 'on',

    viewport: {
      width: 1440,
      height: 900,
    },
  },

  projects: [
    {
      name: 'Google Chrome',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
      },
    },
  ],
});