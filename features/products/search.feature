Feature: Search Products
  As a visitor
  I want to search for products by name
  So that I can quickly find specific items

  @TC9
  Scenario: Search for a product by name
    Given I open the home page
    When I click on Products in the navigation
    And I search for "T-Shirt"
    Then I should see the Searched Products heading
    And I should see at least one search result
