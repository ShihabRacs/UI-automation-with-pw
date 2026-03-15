
// ProductsPage.js — actions for the All Products page

class ProductsPage {
  constructor(page) {
    this.page = page;

    this.searchInput    = page.locator('#search_product');
    this.searchButton   = page.locator('#submit_search');
    this.productCards   = page.locator('.product-image-wrapper');
    this.searchHeading  = page.locator('h2:has-text("Searched Products")');
  }

  // Go to the products listing page
  async open() {
    await this.page.goto('/products');
  }

  // Search for a product by name
  async searchProduct(name) {
    await this.searchInput.fill(name);
    await this.searchButton.click();
  }

  // Get the number of product cards shown
  async getProductCount() {
    return this.productCards.count();
  }

  // Click "View Product" for the product at a given index (0 = first)
  async viewProduct(index = 0) {
    await this.productCards.nth(index).locator('a:has-text("View Product")').click();
  }

  // Add the product at the given index to the cart
  async addToCart(index = 0) {
    const card = this.productCards.nth(index);
    await card.locator('.productinfo a.add-to-cart').click();
  }
}

module.exports = { ProductsPage };
