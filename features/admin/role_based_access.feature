@admin @security @regression
Feature: Role Based Access Control
  As a system administrator
  I want role-based permissions enforced
  So that patient data remains secure

  @rbac @TC028
  Scenario: Admin user has Admin menu access
    Given I am logged in as "admin"
    Then I should see the Admin menu

  @rbac @TC029
  Scenario: Physician does NOT have Admin menu access
    Given I am logged in as "physician"
    Then I should NOT see the Admin menu

  @rbac @TC030
  Scenario: Clinician does NOT have Admin menu access
    Given I am logged in as "clinician"
    Then I should NOT see the Admin menu

  @rbac @TC031
  Scenario: Accountant role login and dashboard
    Given I am logged in as "accountant"
    Then I should see the OpenEMR dashboard
    And all main menu items should be visible

  @rbac @TC032
  Scenario: Receptionist limited access verification
    Given I am logged in as "receptionist"
    Then I should NOT see the Admin menu
    When I navigate to the Patient Finder
    Then I should see the Patient Finder interface
