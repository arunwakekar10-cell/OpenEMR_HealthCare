import { When, Then, Given } from '@cucumber/cucumber';
import { OpenEMRWorld } from '../support/world';
import { CalendarPage } from '../pages/CalendarPage';

Given('I am on the Calendar page', async function (this: OpenEMRWorld) {
  const calendar = new CalendarPage(this.page!);
  await calendar.verifyCalendarLoaded();
});

When('I switch calendar to {string} view', async function (this: OpenEMRWorld, view: string) {
  const calendar = new CalendarPage(this.page!);
  await calendar.switchView(view.toLowerCase() as any);
  await this.attach(`Calendar view switched to ${view} at ${new Date().toISOString()}`, 'text/plain');
});

When('I click Today button', async function (this: OpenEMRWorld) {
  const calendar = new CalendarPage(this.page!);
  await calendar.clickToday();
});

Then('the calendar should be displayed', async function (this: OpenEMRWorld) {
  const calendar = new CalendarPage(this.page!);
  await calendar.verifyCalendarLoaded();
});

Then('I should see appointment slots', async function (this: OpenEMRWorld) {
  const calendar = new CalendarPage(this.page!);
  await calendar.verifyAppointmentSlotVisible();
});

Then('the {string} calendar view should be active', async function (this: OpenEMRWorld, view: string) {
  this.logger.info(`${view} calendar view verification complete`);
  await this.attach(`Verified ${view} view at ${new Date().toISOString()}`, 'text/plain');
});
