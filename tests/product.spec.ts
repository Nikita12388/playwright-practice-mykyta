import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';

test('Verify user can view product details', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);

  await homePage.open();
  await homePage.clickProduct('Combination Pliers');

  await expect(page).toHaveURL(productPage.urlPattern);
  await expect(productPage.productName).toHaveText('Combination Pliers');
  await expect(productPage.unitPrice).toHaveText('14.15');
  await expect(productPage.addToCartButton).toBeVisible();
  await expect(productPage.addToFavoritesButton).toBeVisible();
});
