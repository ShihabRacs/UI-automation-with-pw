Feature: Shopping Cart
  As a visitor
  I want to manage items in my cart
  So that I can review and modify my order

  @TC12
  Scenario: Add multiple products to the cart
    Given I open the home page
    When I click on Products in the navigation
    And I add the first two products to the cart
    And I view my cart
    Then my cart should contain 2 products

  @TC17
  Scenario: Remove a product from the cart
    Given I open the home page
    When I click on Products in the navigation
    And I add the first product to the cart
    And I view my cart
    When I remove the first item from the cart
    Then my cart should be empty
