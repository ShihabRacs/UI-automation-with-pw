const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { HomePage }     = require('../pages/HomePage');
const { AuthPage }     = require('../pages/AuthPage');
const { ProductsPage } = require('../pages/ProductsPage');
const path = require('path');
const fs   = require('fs');

setDefaultTimeout(60000);

Before(async function () {
  this.browser = await chromium.launch({ headless: false, slowMo: 500 });
  this.context = await this.browser.newContext({
    baseURL: 'https://automationexercise.com',
    viewport: { width: 1280, height: 720 },
  });
  this.page         = await this.context.newPage();
  this.homePage     = new HomePage(this.page);
  this.authPage     = new AuthPage(this.page);
  this.productsPage = new ProductsPage(this.page);
});

After(async function (scenario) {
  if (scenario.result.status === 'FAILED') {
    const screenshotDir = path.join(__dirname, '../reports/screenshots');
    fs.mkdirSync(screenshotDir, { recursive: true });
    const safeName = scenario.pickle.name.replace(/[^a-z0-9]/gi, '_');
    await this.page.screenshot({
      path: path.join(screenshotDir, `${safeName}.png`),
    });
  }
  await this.browser.close();
});
