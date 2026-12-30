import { test, expect } from '../fixtures/fixtures';

test('Verify user can add product to cart', async ({ app }) => {
  await app.homePage.open();
  await app.homePage.clickProduct('Slip Joint Pliers');

  await expect(app.page).toHaveURL(app.productPage.urlPattern);
  await expect(app.productPage.productName).toHaveText('Slip Joint Pliers');
  await expect(app.productPage.unitPrice).toHaveText('9.17');

  await app.productPage.addToCart();

  await expect(app.productPage.alert).toBeVisible();
  await expect(app.productPage.alert).toHaveText('Product added to shopping cart.');
  // Waits up to 8 seconds for the alert to disappear; fails if it is still visible after that.
  await expect(app.productPage.alert).toBeHidden({ timeout: 8_000 });
  await expect(app.productPage.header.cartQuantity).toHaveText('1');

  await app.productPage.header.clickCart();

  await expect(app.page).toHaveURL(app.cartPage.url);
  await expect(app.cartPage.productTitles).toHaveCount(1);
  await expect(app.cartPage.productTitles).toHaveText('Slip Joint Pliers');
  await expect(app.cartPage.proceedToCheckoutButton).toBeVisible();
});
