const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');
const CartPage = require('../../pages/CartPage');
const CheckoutPage = require('../../pages/CheckoutPage');
const FileHelper = require('../../utils/fileHelper');
const settings = require('../../config/settings.json');

test.describe('Checkout Tests', () => {
  test('TC07 - checkout should complete using credentials saved by login test', async ({ page }) => {
    // Read the result file written by TC01 (login test)
    const savedResults = FileHelper.readJSON(settings.testData.uiResultsFile);

    let username = settings.saucedemo.username;
    if (savedResults?.loginTest?.status === 'passed') {
      username = savedResults.loginTest.username;
      console.log(`Picked username from TC01 result: ${username}`);
    }

    const loginPage = new LoginPage(page);
    await page.goto('/');
    await loginPage.login(username, settings.saucedemo.password);

    const productsPage = new ProductsPage(page);
    await productsPage.addFirstProductToCart();
    await productsPage.goToCart();

    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillShippingInfo('Jane', 'Doe', '90210');
    await checkoutPage.completeOrder();

    const successMsg = await checkoutPage.getSuccessMessage();
    expect(successMsg).toContain('Thank you for your order!');

    FileHelper.mergeJSON(settings.testData.uiResultsFile, {
      checkoutTest: {
        status: 'passed',
        usedSavedUsername: !!savedResults?.loginTest,
        username,
        successMessage: successMsg,
        timestamp: new Date().toISOString(),
      },
    });
  });
});
