import { test as base, expect } from '@playwright/test';
import { App } from '../pages/App';

// The session file saved by tests/auth.login.spec.ts (the 'auth' project in playwright.config.ts).
export const authFile = 'playwright/.auth/user.json';

type AppFixtures = {
  // All page objects for a guest (not logged-in) user.
  app: App;
  // The same page objects, but the browser already has the saved session, so the user is logged in.
  loggedInApp: App;
};

// Our own `test`: Playwright's `test` plus the `app` and `loggedInApp` fixtures.
// Tests import `test` and `expect` from this file instead of '@playwright/test'.
export const test = base.extend<AppFixtures>({
  // Uses Playwright's built-in `page` fixture.
  app: async ({ page }, use) => {
    await use(new App(page));
  },

  // No UI login here. The session can only be loaded when a browser context is created,
  // so this fixture creates its own context from the saved file and an App on top of it.
  loggedInApp: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: authFile });
    const page = await context.newPage();

    await use(new App(page));

    // Cleanup after the test: we created this context ourselves, so we close it ourselves.
    await context.close();
  },
});

export { expect };
