import { test, expect } from '../fixtures/fixtures';

test('Verify user can view product details', async ({ app }) => {
  await app.homePage.open();
  await app.homePage.clickProduct('Combination Pliers');

  await expect(app.page).toHaveURL(app.productPage.urlPattern);
  await expect(app.productPage.productName).toHaveText('Combination Pliers');
  await expect(app.productPage.unitPrice).toHaveText('14.15');
  await expect(app.productPage.addToCartButton).toBeVisible();
  await expect(app.productPage.addToFavoritesButton).toBeVisible();
});
