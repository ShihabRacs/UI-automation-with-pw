const { When, Then } = require('@cucumber/cucumber');
const { expect }     = require('@playwright/test');

When('I add the first two products to the cart', async function () {
  await this.page.locator('.product-image-wrapper').nth(0).hover();
  await this.page.locator('.product-image-wrapper').nth(0).locator('a.add-to-cart').first().click();
  await this.page.locator('button:has-text("Continue Shopping")').click();
  await this.page.locator('.product-image-wrapper').nth(1).hover();
  await this.page.locator('.product-image-wrapper').nth(1).locator('a.add-to-cart').first().click();
});

When('I add the first product to the cart', async function () {
  await this.page.locator('.product-image-wrapper').nth(0).hover();
  await this.page.locator('.product-image-wrapper').nth(0).locator('a.add-to-cart').first().click();
});

When('I view my cart', async function () {
  await this.page.locator('a:has-text("View Cart")').click();
});

Then('my cart should contain {int} products', async function (count) {
  const cartRows = this.page.locator('#cart_info_table tbody tr');
  await expect(cartRows).toHaveCount(count);
});

When('I remove the first item from the cart', async function () {
  await this.page.locator('.cart_quantity_delete').first().click();
});

Then('my cart should be empty', async function () {
  await expect(this.page.locator('#empty_cart')).toBeVisible();
});
