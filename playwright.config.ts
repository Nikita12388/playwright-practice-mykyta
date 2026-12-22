import { defineConfig, devices } from '@playwright/test';

// See https://playwright.dev/docs/test-configuration.
export default defineConfig({
  testDir: './tests',
  // Run test files in parallel.
  fullyParallel: true,
  // Fail the build on CI if test.only is left in the source code.
  forbidOnly: !!process.env.CI,
  // Retry failed tests only on CI.
  retries: process.env.CI ? 2 : 0,
  // Use one worker on CI for a more stable run.
  workers: process.env.CI ? 1 : undefined,
  // Generate an HTML report. See https://playwright.dev/docs/test-reporters.
  reporter: 'html',
  // Shared settings for all browser projects.
  use: {
    // Base URL for actions such as `await page.goto('/auth/login')`.
    baseURL: 'https://practicesoftwaretesting.com',

    // The site marks elements with `data-test` (not the default `data-testid`), used by `page.getByTestId()`.
    testIdAttribute: 'data-test',

    // Collect a trace only when retrying a failed test.
    trace: 'on-first-retry',
  },

  // Configure desktop browser projects.
  projects: [
    // Logs in once and saves the session to playwright/.auth/user.json.
    // Runs only auth.login.spec.ts, before the browser projects below.
    {
      name: 'auth',
      testMatch: /auth\.login\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },

    // Each browser project waits for 'auth' to finish (dependencies)
    // and does not run auth.login.spec.ts again (testIgnore).
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['auth'],
      testIgnore: /auth\.login\.spec\.ts/,
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      dependencies: ['auth'],
      testIgnore: /auth\.login\.spec\.ts/,
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      dependencies: ['auth'],
      testIgnore: /auth\.login\.spec\.ts/,
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
