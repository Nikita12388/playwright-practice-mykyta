import { test, expect } from '../fixtures/fixtures';
import { PowerTools } from '../test-data/categories';

test('Verify user can filter products by category', async ({ app }) => {
  await app.homePage.open();
  await app.homePage.filterByCategory(PowerTools.Sander);

  // Waits until the filtered products are shown (the list is empty for a moment while it reloads).
  // Also makes sure the check below does not pass on an empty list.
  await expect(app.homePage.productNames).not.toHaveCount(0);

  const productNames = await app.homePage.getProductNames();
  for (const name of productNames) {
    expect(name).toContain(PowerTools.Sander);
  }
});
