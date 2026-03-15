Feature: Newsletter Subscription
  As a visitor
  I want to subscribe to the newsletter
  So that I can receive updates and offers

  @TC10
  Scenario: Subscribe to newsletter on Home page
    Given I open the home page
    When I scroll to the bottom of the page
    And I subscribe with email "subscriber@example.com"
    Then I should see the subscription success message
