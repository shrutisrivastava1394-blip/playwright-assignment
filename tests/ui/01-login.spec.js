const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');
const FileHelper = require('../../utils/fileHelper');
const settings = require('../../config/settings.json');

test.describe('Login Page Tests', () => {
  test('TC01 - valid credentials should land on products page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/');
    await loginPage.login(settings.saucedemo.username, settings.saucedemo.password);

    const productsPage = new ProductsPage(page);
    const pageTitle = await productsPage.getPageTitle();
    expect(pageTitle).toBe('Products');

    // Save result so test 4 can consume it
    FileHelper.mergeJSON(settings.testData.uiResultsFile, {
      loginTest: {
        status: 'passed',
        username: settings.saucedemo.username,
        pageTitle,
        timestamp: new Date().toISOString(),
      },
    });
  });

  test('TC02 - invalid credentials should show error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/');
    await loginPage.login('wrong_user', 'wrong_pass');

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });
});
