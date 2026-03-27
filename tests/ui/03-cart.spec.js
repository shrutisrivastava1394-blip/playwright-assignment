const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');
const CartPage = require('../../pages/CartPage');
const FileHelper = require('../../utils/fileHelper');
const settings = require('../../config/settings.json');

test.describe('Cart Tests', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/');
    await loginPage.login(settings.saucedemo.username, settings.saucedemo.password);
  });

  test('TC05 - adding a product should update cart badge', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const addedProduct = await productsPage.addFirstProductToCart();

    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe(1);

    FileHelper.mergeJSON(settings.testData.uiResultsFile, {
      cartTest: {
        status: 'passed',
        addedProduct,
        timestamp: new Date().toISOString(),
      },
    });
  });

  test('TC06 - cart page should reflect added item', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const addedProduct = await productsPage.addFirstProductToCart();
    await productsPage.goToCart();

    const cartPage = new CartPage(page);
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);

    const itemNames = await cartPage.getCartItemNames();
    expect(itemNames[0]).toBe(addedProduct);
  });
});
