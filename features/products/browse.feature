Feature: Browse Products
  As a visitor
  I want to browse all products
  So that I can find items to purchase

  @TC8
  Scenario: View all products and open a product detail page
    Given I open the home page
    When I click on Products in the navigation
    Then I should be on the Products page
    And I should see at least one product listed
    When I view the first product
    Then I should see the product detail information
