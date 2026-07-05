@patient @regression
Feature: Patient Management
  As a clinical user
  I want to search, create and manage patients
  So that I can deliver healthcare efficiently

  Background:
    Given I am logged in as "physician"

  @smoke @TC014
  Scenario: Access Patient Finder
    When I navigate to the Patient Finder
    Then I should see the Patient Finder interface

  @regression @TC015
  Scenario: Search existing patient
    Given I am on the Patient Finder page
    When I search for patient "Smith"
    Then patient search results should be displayed

  @regression @TC016
  Scenario: Search patient by first name
    Given I am on the Patient Finder page
    When I search for patient "John"
    Then patient search results should be displayed

  @smoke @TC017
  Scenario: Open New Patient form
    When I navigate to the Patient Finder
    And I click Add New Patient
    Then the patient demographics form should be visible

  @regression @TC018
  Scenario: Fill new patient demographics
    Given I am on the Patient Finder page
    When I click Add New Patient
    And I fill in new patient demographics
    Then the patient demographics form should be visible
    And I should be able to save the new patient

  @regression @TC019
  Scenario: Create patient with custom name
    Given I am on the Patient Finder page
    When I click Add New Patient
    And I fill patient with first name "Automation" and last name "Framework"
    Then I should be able to save the new patient

  @clinician @TC020
  Scenario: Clinician can access patient finder
    Given I am logged in as "clinician"
    When I navigate to the Patient Finder
    Then I should see the Patient Finder interface

  @receptionist @TC021
  Scenario: Receptionist patient search workflow
    Given I am logged in as "receptionist"
    When I navigate to the Patient Finder
    Then I should see the Patient Finder interface
    When I search for patient "Test"
    Then patient search results should be displayed
