const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');
const FileHelper = require('../../utils/fileHelper');
const settings = require('../../config/settings.json');

test.describe('Products Page Tests', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/');
    await loginPage.login(settings.saucedemo.username, settings.saucedemo.password);
  });

  test('TC03 - products page should list items', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const count = await productsPage.getProductCount();
    expect(count).toBeGreaterThan(0);

    FileHelper.mergeJSON(settings.testData.uiResultsFile, {
      productsTest: {
        status: 'passed',
        productCount: count,
        timestamp: new Date().toISOString(),
      },
    });
  });

  test('TC04 - sort by price low to high should reorder list', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.sortProducts('lohi');

    const prices = await page.locator('.inventory_item_price').allTextContents();
    const numericPrices = prices.map((p) => parseFloat(p.replace('$', '')));

    for (let i = 0; i < numericPrices.length - 1; i++) {
      expect(numericPrices[i]).toBeLessThanOrEqual(numericPrices[i + 1]);
    }
  });
});
