// HomePage.js — actions for the Home page

class HomePage {
  constructor(page) {
    this.page = page;

    // Locators (what to find on the page)
    this.logo           = page.locator('img[alt="Website for automation practice"]');
    this.signupLoginBtn = page.getByRole('link', { name: ' Signup / Login' });
    this.loggedInAsText = page.locator('a:has-text("Logged in as")');
    this.logoutBtn      = page.getByRole('link', { name: ' Logout' });
    this.deleteAccountBtn = page.getByRole('link', { name: ' Delete Account' });
    this.cartBtn        = page.getByRole('link', { name: ' Cart' });
    this.productsBtn    = page.getByRole('link', { name: ' Products' });
    this.subscriptionEmail  = page.locator('#susbscribe_email');
    this.subscribeButton    = page.locator('#subscribe');
    this.subscriptionSuccess = page.locator('#success-subscribe');
  }

  // Open the home page
  async open() {
    await this.page.goto('/');
  }

  // Click "Signup / Login" in the top nav
  async goToSignupLogin() {
    await this.signupLoginBtn.click();
  }

  // Check if the user is shown as logged in
  async isLoggedIn(username) {
    return this.loggedInAsText.filter({ hasText: username }).isVisible();
  }

  // Subscribe to the newsletter at the bottom of the page
  async subscribeWithEmail(email) {
    await this.subscriptionEmail.fill(email);
    await this.subscribeButton.click();
  }
}

module.exports = { HomePage };
