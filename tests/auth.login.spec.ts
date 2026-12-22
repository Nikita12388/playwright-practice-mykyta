import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';

// Runs once, before all other tests (the 'auth' project in playwright.config.ts).
// Logs in through the UI and saves the session (cookies and localStorage) to a file.
// Other tests load this file with `test.use({ storageState: ... })` and start already logged in.
test('Log in and save the session', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);

  await loginPage.open();
  await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01');

  // Make sure the login worked before saving, otherwise we would save an empty session.
  await expect(page).toHaveURL(accountPage.url);
  // The user name is loaded by a separate request after login, which can be slow on CI (GitHub Actions),
  // so this check waits up to 15 seconds instead of the default 5.
  await expect(accountPage.header.userMenu).toContainText('Jane Doe', { timeout: 15_000 });

  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});
