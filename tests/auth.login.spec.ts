import { test, expect, authFile } from '../fixtures/fixtures';
import { customer } from '../test-data/users';

// Runs once, before all other tests (the 'auth' project in playwright.config.ts).
// Logs in through the UI and saves the session (cookies and localStorage) to a file.
// Other tests start already logged in with this file: via `test.use({ storageState })` or the `loggedInApp` fixture.
test('Log in and save the session', async ({ app }) => {
  await app.loginPage.open();
  await app.loginPage.login(customer.email, customer.password);

  // Make sure the login worked before saving, otherwise we would save an empty session.
  await expect(app.page).toHaveURL(app.accountPage.url);
  // The user name is loaded by a separate request after login, which can be slow on CI (GitHub Actions),
  // so this check waits up to 15 seconds instead of the default 5.
  await expect(app.accountPage.header.userMenu).toContainText(customer.fullName, { timeout: 15_000 });

  await app.page.context().storageState({ path: authFile });
});
