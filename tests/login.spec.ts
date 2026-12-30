import { test, expect, authFile } from '../fixtures/fixtures';
import { customer } from '../test-data/users';

// Start every test in this file already logged in, using the session saved by auth.login.spec.ts.
test.use({ storageState: authFile });

test('Verify logged-in user can open the account page', async ({ app }) => {
  await app.accountPage.open();

  await expect(app.page).toHaveURL(app.accountPage.url);
  await expect(app.accountPage.pageTitle).toHaveText('My account');
  await expect(app.accountPage.header.userMenu).toContainText(customer.fullName);
});
