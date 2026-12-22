const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

test.describe('SauceDemo Inventory & Cart', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('sorts products by price low to high', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy('lohi');

    const priceTexts = await inventoryPage.itemPrices.allTextContents();
    const prices = priceTexts.map((t) => Number(t.replace('$', '')));
    const sorted = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sorted);
  });

  test('adds and removes items updating the cart badge', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addItemBySlug('sauce-labs-backpack');
    await inventoryPage.addItemBySlug('sauce-labs-bike-light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeItemBySlug('sauce-labs-bike-light');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});