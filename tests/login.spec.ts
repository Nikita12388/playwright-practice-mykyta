import { test, expect } from '@playwright/test';
import { AccountPage } from '../pages/AccountPage';

// Start every test in this file already logged in, using the session saved by auth.login.spec.ts.
test.use({ storageState: 'playwright/.auth/user.json' });

test('Verify logged-in user can open the account page', async ({ page }) => {
  const accountPage = new AccountPage(page);

  await accountPage.open();

  await expect(page).toHaveURL(accountPage.url);
  await expect(accountPage.pageTitle).toHaveText('My account');
  await expect(accountPage.header.userMenu).toContainText('Jane Doe');
});
