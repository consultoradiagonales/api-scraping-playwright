import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    timeout: 30 * 1000,
    expect: {
      timeout: 5000,
        },

  reporter: [
        ['html'],
        ['list'],
      ],

      outputDir: 'test-results/',

      use: {
    baseURL: 'https://www.bcra.gob.ar',
          trace: 'on-first-retry',
          screenshot: 'only-on-failure',
          video: 'retain-on-failure',
      },

  projects: [
{
      name: 'chromium',
              use: { ...devices['Desktop Chrome'] },
},
    {
          name: 'firefox',
                  use: { ...devices['Desktop Firefox'] },
  },
  ],
});
