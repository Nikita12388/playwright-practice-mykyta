import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { PowerTools } from '../test-data/categories';

test('Verify user can filter products by category', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.open();
  await homePage.filterByCategory(PowerTools.Sander);

  // Waits until the filtered products are shown (the list is empty for a moment while it reloads).
  // Also makes sure the check below does not pass on an empty list.
  await expect(homePage.productNames).not.toHaveCount(0);

  const productNames = await homePage.getProductNames();
  for (const name of productNames) {
    expect(name).toContain(PowerTools.Sander);
  }
});
