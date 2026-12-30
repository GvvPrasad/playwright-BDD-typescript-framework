Feature: User login Functionality

  As a registered user
  I want to log in to the application
  So that I can access my account successfully

  @smoke @login
  Scenario: Verify successful login with valid credentials
    Given the user opens the application
    When the user clicks on "menuItem" in the menu
    Then the user should be navigated to "desiredPage"
    When the user submit the login details
    Then the user name is displayed in profile
