const { Given, When, Then } = require('@cucumber/cucumber');
const { expect }            = require('@playwright/test');
const { createUser }        = require('../utils/testData');

// ── Given ──────────────────────────────────────────────────────────────────

Given('I open the home page', async function () {
  await this.homePage.open();
  await expect(this.homePage.logo).toBeVisible();
});

Given('I am logged in as a new user', async function () {
  this.currentUser = createUser();
  await this.homePage.open();
  await this.homePage.goToSignupLogin();
  await this.authPage.startSignup(this.currentUser.name, this.currentUser.email);
  await this.authPage.fillAccountDetails(this.currentUser);
  await this.authPage.continueBtn.click();
  await expect(this.homePage.loggedInAsText).toContainText(this.currentUser.name);
});

Given('I have an existing registered account', async function () {
  this.currentUser = createUser();
  await this.homePage.open();
  await this.homePage.goToSignupLogin();
  await this.authPage.startSignup(this.currentUser.name, this.currentUser.email);
  await this.authPage.fillAccountDetails(this.currentUser);
  await this.authPage.continueBtn.click();
  await this.homePage.logoutBtn.click();
});

// ── When ───────────────────────────────────────────────────────────────────

When('I navigate to the Signup Login page', async function () {
  await this.homePage.goToSignupLogin();
});

When('I enter my name and a new unique email', async function () {
  this.currentUser = createUser();
  await this.authPage.startSignup(this.currentUser.name, this.currentUser.email);
});

When('I submit the registration form', async function () {
  await this.authPage.fillAccountDetails(this.currentUser);
});

When('I log in with valid credentials', async function () {
  await expect(this.page.locator('h2:has-text("Login to your account")')).toBeVisible();
  await this.authPage.login(this.currentUser.email, this.currentUser.password);
});

When('I log in with incorrect credentials', async function () {
  await this.authPage.login('wrong_email@example.com', 'WrongPassword123');
});

When('I try to sign up with the same email again', async function () {
  await this.authPage.startSignup(this.currentUser.name, this.currentUser.email);
});

When('I click the Continue button', async function () {
  await this.authPage.continueBtn.click();
});

When('I delete my account', async function () {
  await this.homePage.deleteAccountBtn.click();
});

When('I click the Logout button', async function () {
  await this.homePage.logoutBtn.click();
});

// ── Then ───────────────────────────────────────────────────────────────────

Then('I should be logged in as my username', async function () {
  await expect(this.homePage.loggedInAsText).toContainText(this.currentUser.name);
});

Then('the {string} page should be displayed', async function (pageTitle) {
  const selector = pageTitle === 'ACCOUNT CREATED!'
    ? '[data-qa="account-created"]'
    : '[data-qa="account-deleted"]';
  await expect(this.page.locator(selector)).toBeVisible();
});

Then('I should see the login error {string}', async function (_errorMsg) {
  await expect(this.authPage.loginErrorMsg).toBeVisible();
});

Then('I should see the signup error {string}', async function (_errorMsg) {
  await expect(this.authPage.signupErrorMsg).toBeVisible();
});

Then('I should be redirected to the Login page', async function () {
  await expect(this.page).toHaveURL(/login/);
  await expect(this.page.locator('h2:has-text("Login to your account")')).toBeVisible();
});
