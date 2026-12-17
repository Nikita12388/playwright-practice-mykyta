import { type Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

export class HomePage {
  readonly page: Page;
  readonly header: HeaderFragment;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderFragment(page);
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  // Opens a product from the product list by its name, for example "Combination Pliers".
  async clickProduct(name: string): Promise<void> {
    await this.page.getByTestId('product-name').filter({ hasText: name }).click();
  }
}
