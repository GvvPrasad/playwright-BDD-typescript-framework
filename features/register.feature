Feature: User Registration
As a user I want to register in the application

  Scenario: Registrating a user with valid details
    Given the user opens the application
    When the user clicks on "menuItem" in the menu
    Then the user should be navigated to "desiredPage"
    When the "name" and "email" are submited for registraction
    Then the user should be navigated to "desiredPage"
    And the name and email are autofilled
    Then enter the "password"
    And select the date of birth
    Then enter the "firstname" and "lastname"
    And select country
    Then enter "state", "city","zipcaode" and "mobilenumber"
    And click on create account
    Then the user should be navigated to "desiredPage"
    And success message is displayed
    When user click on continue
    Then the user should be navigated to "desiredPage"
    And the user name is displayed in profile 