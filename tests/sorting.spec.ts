import { test, expect } from '../fixtures/fixtures';

// Test data: one item = one test. Each test below is created once for each item.
// `compare` says in which order two values must go.

const nameSortingCases = [
  {
    option: 'Name (A - Z)',
    order: 'ascending',
    compare: (a: string, b: string) => a.localeCompare(b),
  },
  {
    option: 'Name (Z - A)',
    order: 'descending',
    compare: (a: string, b: string) => b.localeCompare(a),
  },
];

const priceSortingCases = [
  {
    option: 'Price (Low - High)',
    order: 'ascending',
    compare: (a: number, b: number) => a - b,
  },
  {
    option: 'Price (High - Low)',
    order: 'descending',
    compare: (a: number, b: number) => b - a,
  },
];

for (const { option, order, compare } of nameSortingCases) {
  test(`Verify user can perform sorting by name (${order})`, async ({ app }) => {
    await app.homePage.open();
    await app.homePage.sortBy(option);

    // Make sure products are shown: an empty list would pass the sorting check below.
    await expect(app.homePage.productNames).not.toHaveCount(0);

    const actualNames = await app.homePage.getProductNames();
    // Sort a copy of the names ourselves and compare it with the order on the page.
    const expectedNames = [...actualNames].sort(compare);

    expect(actualNames).toEqual(expectedNames);
  });
}

for (const { option, order, compare } of priceSortingCases) {
  test(`Verify user can perform sorting by price (${order})`, async ({ app }) => {
    await app.homePage.open();
    await app.homePage.sortBy(option);

    // Make sure products are shown: an empty list would pass the sorting check below.
    await expect(app.homePage.productPrices).not.toHaveCount(0);

    const actualPrices = await app.homePage.getProductPrices();
    // Every price must be read as a real number (not NaN), otherwise the comparison below means nothing.
    expect(actualPrices.every((price) => !Number.isNaN(price))).toBe(true);
    // Sort a copy of the prices ourselves and compare it with the order on the page.
    const expectedPrices = [...actualPrices].sort(compare);

    expect(actualPrices).toEqual(expectedPrices);
  });
}
