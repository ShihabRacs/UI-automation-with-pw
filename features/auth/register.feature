Feature: User Registration
  As a visitor
  I want to register for a new account
  So that I can access the platform

  @TC1
  Scenario: Register a new user and delete the account
    Given I open the home page
    When I navigate to the Signup Login page
    And I enter my name and a new unique email
    And I submit the registration form
    Then the "ACCOUNT CREATED!" page should be displayed
    When I click the Continue button
    Then I should be logged in as my username
    When I delete my account
    Then the "ACCOUNT DELETED!" page should be displayed

  @TC5
  Scenario: Register with an already-used email shows an error
    Given I have an existing registered account
    When I navigate to the Signup Login page
    And I try to sign up with the same email again
    Then I should see the signup error "Email Address already exist!"
