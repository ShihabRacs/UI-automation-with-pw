Feature: User Login
  As a registered user
  I want to log into my account
  So that I can access my profile and orders

  @TC2
  Scenario: Login with valid credentials
    Given I have an existing registered account
    When I navigate to the Signup Login page
    And I log in with valid credentials
    Then I should be logged in as my username
    When I delete my account
    Then the "ACCOUNT DELETED!" page should be displayed

  @TC3
  Scenario: Login with incorrect credentials shows an error
    Given I open the home page
    When I navigate to the Signup Login page
    And I log in with incorrect credentials
    Then I should see the login error "Your email or password is incorrect!"
