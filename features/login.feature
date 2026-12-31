Feature: User login Functionality
  As a registered user
  I want to log in to the application
  So that I can access my account successfully

  @smoke @login
  Scenario: Verify successful login with valid credentials
    Given the user launches the application and clicks on "menuItem" in the navigation menu
    Then the user should be navigated to "desiredPage"
    When the user submits valid login credentials
    Then the registered user's name should be displayed in the profile
