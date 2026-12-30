import { type Page } from '@playwright/test';
import { HomePage } from './HomePage';
import { LoginPage } from './LoginPage';
import { AccountPage } from './AccountPage';
import { ProductPage } from './ProductPage';
import { CartPage } from './CartPage';
import { CheckoutSignInPage } from './CheckoutSignInPage';
import { BillingAddressPage } from './BillingAddressPage';
import { PaymentPage } from './PaymentPage';

// One entry point to all page objects. Tests get it from the `app` fixture
// and write `app.homePage.open()` instead of creating every page object with `new`.
export class App {
  readonly page: Page;
  readonly homePage: HomePage;
  readonly loginPage: LoginPage;
  readonly accountPage: AccountPage;
  readonly productPage: ProductPage;
  readonly cartPage: CartPage;
  readonly checkoutSignInPage: CheckoutSignInPage;
  readonly billingAddressPage: BillingAddressPage;
  readonly paymentPage: PaymentPage;

  constructor(page: Page) {
    this.page = page;
    this.homePage = new HomePage(page);
    this.loginPage = new LoginPage(page);
    this.accountPage = new AccountPage(page);
    this.productPage = new ProductPage(page);
    this.cartPage = new CartPage(page);
    this.checkoutSignInPage = new CheckoutSignInPage(page);
    this.billingAddressPage = new BillingAddressPage(page);
    this.paymentPage = new PaymentPage(page);
  }
}
