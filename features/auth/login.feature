@auth @smoke @regression
Feature: OpenEMR Login Authentication
  As a healthcare user
  I want to authenticate securely into OpenEMR
  So that I can access patient records based on my role

  Background:
    Given I am on the OpenEMR login page

  @smoke @critical @TC001
  Scenario: Successful Admin Login
    When I enter valid "admin" credentials
    Then I should be successfully logged in
    And I should see the OpenEMR dashboard
    And I should see "admin" role specific dashboard

  @smoke @TC002
  Scenario: Successful Physician Login
    When I login as "physician"
    Then I should be successfully logged in
    And I should see the main calendar screen
    And I should be logged in as "physician"

  @regression @TC003
  Scenario: Successful Clinician Login
    When I login as "clinician"
    Then I should be successfully logged in
    And I should see the OpenEMR dashboard
    And I should see "clinician" role specific dashboard

  @regression @TC004
  Scenario: Successful Accountant Login
    When I login as "accountant"
    Then I should be successfully logged in
    And I should see the OpenEMR dashboard

  @regression @TC005
  Scenario: Successful Receptionist Login
    When I login as "receptionist"
    Then I should be successfully logged in
    And I should see the OpenEMR dashboard
    And I should see "receptionist" role specific dashboard

  @negative @TC006
  Scenario: Invalid username login attempt
    When I attempt login with username "invaliduser" and password "wrongpass"
    Then login should fail with an error
    And I should remain on the login page

  @negative @TC007
  Scenario: Invalid password for valid user
    When I attempt login with username "admin" and password "wrongpassword123"
    Then login should fail with an error
    And I should remain on the login page

  @negative @TC008
  Scenario: Empty credentials login
    When I attempt login with username "" and password ""
    And I click the login button
    Then I should remain on the login page

  @security @TC009
  Scenario: SQL Injection attempt on login
    When I attempt login with username "admin' OR '1'='1" and password "' OR '1'='1"
    Then login should fail with an error
    And I should remain on the login page

  @ui @TC010
  Scenario: Verify login page UI elements
    Then I should see the login form elements

  @smoke @TC011
  Scenario: Successful logout after login
    When I login as "admin"
    Then I should be successfully logged in
    When I logout from OpenEMR
    Then I should be redirected to the login page

  @regression @TC012
  Scenario: Login with language selection
    When I select language "English (Standard)"
    And I login as "physician"
    Then I should be successfully logged in
    And I should see the OpenEMR dashboard

  @performance @TC013
  Scenario: Dashboard load performance check
    When I login as "admin"
    Then I should see the OpenEMR dashboard
    And the dashboard should load within 10 seconds
