import { type Locator, type Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

export class AccountPage {
  readonly url = '/account';
  readonly page: Page;
  readonly header: HeaderFragment;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderFragment(page);
    this.pageTitle = page.getByTestId('page-title');
  }

  async open(): Promise<void> {
    await this.page.goto(this.url);
  }
}
