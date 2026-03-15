const { When, Then } = require('@cucumber/cucumber');
const { expect }     = require('@playwright/test');

When('I click on Products in the navigation', async function () {
  await this.homePage.productsBtn.click();
});

Then('I should be on the Products page', async function () {
  await expect(this.page).toHaveURL(/products/);
});

Then('I should see at least one product listed', async function () {
  const count = await this.productsPage.getProductCount();
  expect(count).toBeGreaterThan(0);
});

When('I view the first product', async function () {
  await this.productsPage.viewProduct(0);
});

Then('I should see the product detail information', async function () {
  await expect(this.page.locator('.product-information h2')).toBeVisible();
  await expect(this.page.locator('.product-information p').first()).toBeVisible();
  await expect(this.page.locator('.product-information span span')).toBeVisible();
});

When('I search for {string}', async function (searchTerm) {
  await this.productsPage.searchProduct(searchTerm);
});

Then('I should see the Searched Products heading', async function () {
  await expect(this.productsPage.searchHeading).toBeVisible();
});

Then('I should see at least one search result', async function () {
  const count = await this.productsPage.getProductCount();
  expect(count).toBeGreaterThan(0);
});
