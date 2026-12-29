import { type Locator, type Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

// Product details page, for example https://practicesoftwaretesting.com/product/<product-id>.
export class ProductPage {
  // The product id in the URL changes, so the URL is checked with a pattern.
  readonly urlPattern = /\/product\//;
  readonly page: Page;
  readonly header: HeaderFragment;
  readonly productName: Locator;
  readonly unitPrice: Locator;
  readonly addToCartButton: Locator;
  readonly addToFavoritesButton: Locator;
  // Pop-up message in the top right corner, for example after "Add to cart".
  // It has no data-test attribute, so it is found by its accessibility role.
  readonly alert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderFragment(page);
    this.productName = page.getByTestId('product-name');
    this.unitPrice = page.getByTestId('unit-price');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.addToFavoritesButton = page.getByTestId('add-to-favorites');
    this.alert = page.getByRole('alert');
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
}
