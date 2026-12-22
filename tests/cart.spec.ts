import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Verify user can add product to cart', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const checkoutPage = new CheckoutPage(page);

  await homePage.open();
  await homePage.clickProduct('Slip Joint Pliers');

  await expect(page).toHaveURL(productPage.urlPattern);
  await expect(productPage.productName).toHaveText('Slip Joint Pliers');
  await expect(productPage.unitPrice).toHaveText('9.17');

  await productPage.addToCart();

  await expect(productPage.alert).toBeVisible();
  await expect(productPage.alert).toHaveText('Product added to shopping cart.');
  // Waits up to 8 seconds for the alert to disappear; fails if it is still visible after that.
  await expect(productPage.alert).toBeHidden({ timeout: 8_000 });
  await expect(productPage.header.cartQuantity).toHaveText('1');

  await productPage.header.clickCart();

  await expect(page).toHaveURL(checkoutPage.url);
  await expect(checkoutPage.productTitles).toHaveCount(1);
  await expect(checkoutPage.productTitles).toHaveText('Slip Joint Pliers');
  await expect(checkoutPage.proceedToCheckoutButton).toBeVisible();
});
