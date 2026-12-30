import { type Locator, type Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';
import { type Category } from '../test-data/categories';

export class HomePage {
  readonly page: Page;
  readonly header: HeaderFragment;
  readonly sortDropdown: Locator;
  // Names of all products shown on the current page of the product list.
  readonly productNames: Locator;
  // Prices of all products shown on the current page, as text such as "$14.15".
  readonly productPrices: Locator;
  // Appears only after the product list has been reloaded with the new sorting.
  readonly sortingCompleted: Locator;
  // Appears only after the product list has been reloaded with the selected filter.
  readonly filterCompleted: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderFragment(page);
    this.sortDropdown = page.getByTestId('sort');
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');
    this.sortingCompleted = page.getByTestId('sorting_completed');
    this.filterCompleted = page.getByTestId('filter_completed');
  }

  // Opens the page and waits until the product list is loaded.
  // Without this wait, a sort selected too early can be overwritten by the first (unsorted) list
  // that arrives from the server later.
  async open(): Promise<void> {
    await this.page.goto('/');
    await this.productNames.first().waitFor();
  }

  // Opens a product from the product list by its name, for example "Combination Pliers".
  async clickProduct(name: string): Promise<void> {
    await this.productNames.filter({ hasText: name }).click();
  }

  // Selects an option in the sort dropdown by its visible text, for example "Name (A - Z)",
  // and waits until the product list is reloaded in the new order.
  async sortBy(option: string): Promise<void> {
    await this.sortDropdown.selectOption({ label: option });
    await this.sortingCompleted.waitFor();
  }

  // Returns the name and price of the first product in the list, for example
  // { name: "Combination Pliers", price: "$14.15" }. The price is kept as text, as the cart shows it.
  async getFirstProduct(): Promise<{ name: string; price: string }> {
    const name = (await this.productNames.first().textContent()) ?? '';
    const price = (await this.productPrices.first().textContent()) ?? '';
    return { name: name.trim(), price: price.trim() };
  }

  async clickFirstProduct(): Promise<void> {
    await this.productNames.first().click();
  }

  // Ticks a category checkbox in the filter list, for example PowerTools.Sander,
  // and waits until the product list is reloaded with this filter.
  // The checkbox is found by its label: its data-test contains a generated id, not the name.
  // `exact: true` is needed so that "Saw" does not also match "Hand Saw".
  async filterByCategory(category: Category): Promise<void> {
    await this.page.getByLabel(category, { exact: true }).check();
    await this.filterCompleted.waitFor();
  }

  // Returns product names in the order they are shown, for example ["Bolt Cutters", "Hammer"].
  async getProductNames(): Promise<string[]> {
    const names = await this.productNames.allTextContents();
    return names.map((name) => name.trim());
  }

  // Returns product prices as numbers in the order they are shown: "$14.15" becomes 14.15.
  async getProductPrices(): Promise<number[]> {
    const prices = await this.productPrices.allTextContents();
    return prices.map((price) => Number(price.replace('$', '').trim()));
  }
}
