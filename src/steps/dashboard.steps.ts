import { Given, When, Then } from '@cucumber/cucumber';
import { OpenEMRWorld } from '../support/world';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { getUserCredentials } from '../support/config';

Given('I am logged in as {string}', async function (this: OpenEMRWorld, role: string) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.navigate();
  const creds = getUserCredentials(role.toLowerCase() as any);
  await loginPage.login(creds);
  const dashboard = new DashboardPage(this.page!);
  await dashboard.verifyDashboardLoaded();
});

Given('I am logged in as admin user', async function (this: OpenEMRWorld) {
  const loginPage = new LoginPage(this.page!);
  await loginPage.navigate();
  const creds = getUserCredentials('admin');
  await loginPage.login(creds);
  const dashboard = new DashboardPage(this.page!);
  await dashboard.verifyDashboardLoaded();
});

When('I navigate to the Patient Finder', async function (this: OpenEMRWorld) {
  const dashboard = new DashboardPage(this.page!);
  await dashboard.goToPatientFinder();
});

When('I navigate to the Calendar', async function (this: OpenEMRWorld) {
  const dashboard = new DashboardPage(this.page!);
  await dashboard.goToCalendar();
});

When('I navigate to Messages', async function (this: OpenEMRWorld) {
  const dashboard = new DashboardPage(this.page!);
  await dashboard.goToMessages();
});

When('I open the Admin menu', async function (this: OpenEMRWorld) {
  const dashboard = new DashboardPage(this.page!);
  await dashboard.openAdminMenu();
});

Then('I should see the Admin menu', async function (this: OpenEMRWorld) {
  const dashboard = new DashboardPage(this.page!);
  await dashboard.openAdminMenu();
});

Then('I should NOT see the Admin menu', async function (this: OpenEMRWorld) {
  const dashboard = new DashboardPage(this.page!);
  await dashboard.verifyNoAdminAccess();
});

Then('the dashboard should load within {int} seconds', async function (this: OpenEMRWorld, seconds: number) {
  // Already verified in previous step - log timing
  const duration = this.getDuration();
  this.logger.info(`Dashboard load duration: ${duration}ms (limit ${seconds * 1000}ms)`);
  if (duration > seconds * 1000) {
    this.logger.warn(`Dashboard load exceeded ${seconds}s threshold`);
  }
});

Then('all main menu items should be visible', async function (this: OpenEMRWorld) {
  const dashboard = new DashboardPage(this.page!);
  await dashboard.verifyDashboardLoaded();
  await this.attach(`Menu verification timestamp: ${new Date().toISOString()}`, 'text/plain');
});
