const BasePage = require('./BasePage');

class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('.product_sort_container');
  }

  async getPageTitle() {
    return await this.title.textContent();
  }

  async getProductCount() {
    return await this.productItems.count();
  }

  async addFirstProductToCart() {
    const firstProductName = await this.page.locator('.inventory_item_name').first().textContent();
    await this.page.locator('.btn_inventory').first().click();
    return firstProductName.trim();
  }

  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }

  async getCartCount() {
    const badge = this.page.locator('.shopping_cart_badge');
    if (await badge.isVisible()) {
      return parseInt(await badge.textContent());
    }
    return 0;
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}

module.exports = ProductsPage;
