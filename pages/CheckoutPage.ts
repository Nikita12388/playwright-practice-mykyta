import { type Locator, type Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

// Cart page: https://practicesoftwaretesting.com/checkout (the first step of checkout).
export class CheckoutPage {
  readonly url = '/checkout';
  readonly page: Page;
  readonly header: HeaderFragment;
  // Product names in the cart table: one element per product row.
  readonly productTitles: Locator;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderFragment(page);
    this.productTitles = page.getByTestId('product-title');
    // The page has several "Proceed to checkout" buttons, one per step; 'proceed-1' is the one on the cart step.
    this.proceedToCheckoutButton = page.getByTestId('proceed-1');
  }

  async open(): Promise<void> {
    await this.page.goto(this.url);
  }
}
