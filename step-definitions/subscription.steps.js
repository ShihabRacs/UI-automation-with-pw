const { When, Then } = require('@cucumber/cucumber');
const { expect }     = require('@playwright/test');

When('I scroll to the bottom of the page', async function () {
  await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
});

When('I subscribe with email {string}', async function (email) {
  await this.homePage.subscribeWithEmail(email);
});

Then('I should see the subscription success message', async function () {
  await expect(this.homePage.subscriptionSuccess).toBeVisible();
});
