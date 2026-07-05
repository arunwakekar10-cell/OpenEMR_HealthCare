import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { OpenEMRWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { config, getUserCredentials } from '../support/config';

// Background / Given steps
Given('I am on the OpenEMR login page', async function (this: OpenEMRWorld) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.navigate();
  this.logger.info(`Login page opened at ${new Date().toISOString()}`);
  // Attach timestamp to allure
  await this.attach(`Login start timestamp: ${new Date().toISOString()}`, 'text/plain');
});

Given('I navigate to OpenEMR login URL', async function (this: OpenEMRWorld) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.navigate();
});

Given('the login page is fully loaded', async function (this: OpenEMRWorld) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.verifyLoginPageLoaded();
});

// When steps
When('I login as {string}', async function (this: OpenEMRWorld, role: string) {
  const loginPage = new LoginPage(this.page!);
  const credentials = getUserCredentials(role as any);
  await loginPage.login(credentials);
  await this.attach(`Logged in as ${role} at ${new Date().toISOString()}`, 'text/plain');
});

When('I enter username {string} and password {string}', async function (this: OpenEMRWorld, username: string, password: string) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.loginWith(username, password);
});

When('I enter valid {string} credentials', async function (this: OpenEMRWorld, role: string) {
  const loginPage = new LoginPage(this.page!);
  const creds = getUserCredentials(role.toLowerCase() as any);
  await loginPage.login(creds);
});

When('I attempt login with username {string} and password {string}', async function (this: OpenEMRWorld, username: string, password: string) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.attemptInvalidLogin(username, password);
});

When('I click the login button', async function (this: OpenEMRWorld) {
  // Already handled in login steps - placeholder for BDD readability
  await this.page?.waitForTimeout(500);
});

When('I select language {string}', async function (this: OpenEMRWorld, language: string) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.selectLanguage(language);
});

When('I logout from OpenEMR', async function (this: OpenEMRWorld) {
  const dashboard = new DashboardPage(this.page!);
  await dashboard.logout();
});

// Then steps
Then('I should be successfully logged in', async function (this: OpenEMRWorld) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.verifyLoginSuccess();
});

Then('I should see the OpenEMR dashboard', async function (this: OpenEMRWorld) {
  const dashboard = new DashboardPage(this.page!);
  await dashboard.verifyDashboardLoaded();
  await this.attach(`Dashboard loaded at: ${new Date().toISOString()}`, 'text/plain');
});

Then('I should see the main calendar screen', async function (this: OpenEMRWorld) {
  const dashboard = new DashboardPage(this.page!);
  await dashboard.verifyDashboardLoaded();
});

Then('I should be logged in as {string}', async function (this: OpenEMRWorld, role: string) {
  const dashboard = new DashboardPage(this.page!);
  const creds = getUserCredentials(role.toLowerCase() as any);
  await dashboard.verifyUserLoggedIn(creds.username);
});

Then('login should fail with an error', async function (this: OpenEMRWorld) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.verifyLoginFailed();
});

Then('I should remain on the login page', async function (this: OpenEMRWorld) {
  const url = this.page?.url() || '';
  expect(url).toContain('login');
});

Then('I should see the login form elements', async function (this: OpenEMRWorld) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.verifyLoginFormElements();
});

Then('I should be redirected to the login page', async function (this: OpenEMRWorld) {
  await this.page?.waitForURL(/login/i, { timeout: 10000 });
  const url = this.page?.url() || '';
  expect(url).toContain('login');
});

Then('I should see {string} role specific dashboard', async function (this: OpenEMRWorld, role: string) {
  const dashboard = new DashboardPage(this.page!);
  await dashboard.verifyDashboardLoaded();
  await dashboard.verifyMenuForRole(role.toLowerCase() as any);
  await this.attach(`Role dashboard verified: ${role} at ${new Date().toISOString()}`, 'text/plain');
});
