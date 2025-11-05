import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  "name": "playwright-ts-poc",
  
  testDir: './tests',
  timeout: 60 * 1000,
  retries: 0,
  reporter:  [
  ['line'],
  ['allure-playwright'],
  ['html', { open: 'never' }]
],

  use: {
    baseURL: 'https://playwright.dev',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [   
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
