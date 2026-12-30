import { type Locator, type Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

// Checkout step 1 - Cart: https://practicesoftwaretesting.com/checkout
export class CartPage {
  readonly url = '/checkout';
  readonly page: Page;
  readonly header: HeaderFragment;
  // One element per product row in the cart table.
  readonly productTitles: Locator;
  // Price of one item, for example "$14.15".
  readonly productPrices: Locator;
  // Price x quantity for each row.
  readonly linePrices: Locator;
  // Total price of the whole cart.
  readonly cartTotal: Locator;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderFragment(page);
    this.productTitles = page.getByTestId('product-title');
    this.productPrices = page.getByTestId('product-price');
    this.linePrices = page.getByTestId('line-price');
    this.cartTotal = page.getByTestId('cart-total');
    // Every checkout step has its own "Proceed to checkout" button: 'proceed-1' belongs to the cart step.
    this.proceedToCheckoutButton = page.getByTestId('proceed-1');
  }

  async open(): Promise<void> {
    await this.page.goto(this.url);
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedToCheckoutButton.click();
  }
}
