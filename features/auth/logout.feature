Feature: User Logout
  As a logged-in user
  I want to log out of my account
  So that my session is terminated

  @TC4
  Scenario: Logout a logged-in user
    Given I am logged in as a new user
    When I click the Logout button
    Then I should be redirected to the Login page
