@calendar @regression
Feature: Calendar and Appointment Management
  As a clinical staff member
  I want to view and manage the appointment calendar
  So that I can coordinate patient care

  Background:
    Given I am logged in as "physician"

  @smoke @TC022
  Scenario: View main calendar dashboard
    When I navigate to the Calendar
    Then the calendar should be displayed
    And I should see appointment slots

  @regression @TC023
  Scenario: Switch calendar to Day view
    Given I am on the Calendar page
    When I switch calendar to "day" view
    Then the "day" calendar view should be active

  @regression @TC024
  Scenario: Switch calendar to Week view
    Given I am on the Calendar page
    When I switch calendar to "week" view
    Then the "week" calendar view should be active

  @regression @TC025
  Scenario: Switch calendar to Month view
    Given I am on the Calendar page
    When I switch calendar to "month" view
    Then the "month" calendar view should be active

  @smoke @TC026
  Scenario: Navigate calendar to Today
    Given I am on the Calendar page
    When I click Today button
    Then the calendar should be displayed

  @receptionist @TC027
  Scenario: Receptionist calendar access
    Given I am logged in as "receptionist"
    When I navigate to the Calendar
    Then the calendar should be displayed
