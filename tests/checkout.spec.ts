import { test, expect } from '../fixtures/fixtures';
import { billingAddress, creditCard } from '../test-data/checkout';
import { customer } from '../test-data/users';
import { getCardExpirationDate } from '../utils/date';

test('Verify logged-in user can buy a product with a credit card', async ({ loggedInApp }) => {
  const app = loggedInApp;

  // Add the first product from the home page to the cart, remembering its name and price.
  await app.homePage.open();
  const product = await app.homePage.getFirstProduct();
  await app.homePage.clickFirstProduct();
  await app.productPage.addToCart();
  await expect(app.productPage.header.cartQuantity).toHaveText('1');

  // Cart: the name, price and total match the added product (1 item, so total = price).
  await app.productPage.header.clickCart();
  await expect(app.cartPage.productTitles).toHaveText(product.name);
  await expect(app.cartPage.productPrices).toHaveText(product.price);
  await expect(app.cartPage.linePrices).toHaveText(product.price);
  await expect(app.cartPage.cartTotal).toHaveText(product.price);
  await app.cartPage.proceedToCheckout();

  // Sign in step: the user is already logged in, so there is no login form, only the message.
  await expect(app.checkoutSignInPage.alreadyLoggedInMessage).toContainText(customer.fullName);
  await expect(app.checkoutSignInPage.emailInput).toBeHidden();
  await expect(app.checkoutSignInPage.passwordInput).toBeHidden();
  await app.checkoutSignInPage.proceedToCheckout();

  // Billing address: fill in only the empty fields.
  await app.billingAddressPage.fillMissingFields(billingAddress);
  await app.billingAddressPage.proceedToCheckout();

  // Payment: credit card that expires 3 months after today.
  await app.paymentPage.payByCreditCard({
    ...creditCard,
    expirationDate: getCardExpirationDate(3),
  });

  await expect(app.paymentPage.paymentSuccessMessage).toHaveText('Payment was successful');
});
