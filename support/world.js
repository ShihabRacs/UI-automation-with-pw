const { World, setWorldConstructor } = require('@cucumber/cucumber');
const { HomePage }     = require('../pages/HomePage');
const { AuthPage }     = require('../pages/AuthPage');
const { ProductsPage } = require('../pages/ProductsPage');

class CustomWorld extends World {
  constructor(options) {
    super(options);

    this.browser      = null;
    this.context      = null;
    this.page         = null;
    this.homePage     = null;
    this.authPage     = null;
    this.productsPage = null;
    this.currentUser  = null;
  }
}

setWorldConstructor(CustomWorld);
