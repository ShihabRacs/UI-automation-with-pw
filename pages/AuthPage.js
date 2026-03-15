// AuthPage.js — actions for Signup and Login forms

class AuthPage {
  constructor(page) {
    this.page = page;

    // --- Login section ---
    this.loginEmailInput    = page.locator('[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('[data-qa="login-password"]');
    this.loginButton        = page.locator('[data-qa="login-button"]');
    this.loginErrorMsg      = page.locator('p:has-text("Your email or password is incorrect!")');

    // --- Signup section ---
    this.signupNameInput    = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput   = page.locator('[data-qa="signup-email"]');
    this.signupButton       = page.locator('[data-qa="signup-button"]');
    this.signupErrorMsg     = page.locator('p:has-text("Email Address already exist!")');

    // --- Account info form (after clicking signup) ---
    this.titleMr            = page.locator('#id_gender1');
    this.passwordInput      = page.locator('[data-qa="password"]');
    this.firstNameInput     = page.locator('[data-qa="first_name"]');
    this.lastNameInput      = page.locator('[data-qa="last_name"]');
    this.companyInput       = page.locator('[data-qa="company"]');
    this.addressInput       = page.locator('[data-qa="address"]');
    this.countrySelect      = page.locator('[data-qa="country"]');
    this.stateInput         = page.locator('[data-qa="state"]');
    this.cityInput          = page.locator('[data-qa="city"]');
    this.zipcodeInput       = page.locator('[data-qa="zipcode"]');
    this.mobileInput        = page.locator('[data-qa="mobile_number"]');
    this.createAccountBtn   = page.locator('[data-qa="create-account"]');
    this.accountCreatedMsg  = page.locator('[data-qa="account-created"]');
    this.continueBtn        = page.locator('[data-qa="continue-button"]');
  }

  // Log in with email and password
  async login(email, password) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  // Start a new signup (name + email, then click Signup)
  async startSignup(name, email) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  // Fill out the full account details form
  async fillAccountDetails(user) {
    await this.titleMr.check();
    await this.passwordInput.fill(user.password);
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.companyInput.fill(user.company);
    await this.addressInput.fill(user.address);
    await this.countrySelect.selectOption(user.country);
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipCode);
    await this.mobileInput.fill(user.mobileNumber);
    await this.createAccountBtn.click();
  }
}

module.exports = { AuthPage };
