import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export interface NewPatientData {
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
  phone?: string;
}

export class PatientDemographicsPage extends BasePage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly dob: Locator;
  readonly genderSelect: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, 'PatientDemographicsPage');
    this.firstName = page.locator('#form_fname, input[name="form_fname"]').first();
    this.lastName = page.locator('#form_lname, input[name="form_lname"]').first();
    this.dob = page.locator('#form_DOB, input[name="form_DOB"]').first();
    this.genderSelect = page.locator('#form_sex, select[name="form_sex"]').first();
    this.saveButton = page.getByRole('button', { name: /save|create|confirm/i }).first()
      .or(page.locator('#create, button[id*="save"]'));
  }

  async fillNewPatient(data: NewPatientData): Promise<void> {
    this.logger.info(`Filling new patient: ${data.firstName} ${data.lastName}`);
    
    // Handle iframe if needed
    let context: Page | any = this.page;
    for (const frame of this.page.frames()) {
      if (await frame.locator('#form_fname').isVisible({ timeout: 500 }).catch(() => false)) {
        context = frame;
        this.logger.info('Found patient form inside iframe');
        break;
      }
    }

    const fn = context.locator ? context.locator('#form_fname, input[name="form_fname"]').first() : this.firstName;
    const ln = context.locator ? context.locator('#form_lname, input[name="form_lname"]').first() : this.lastName;
    const dob = context.locator ? context.locator('#form_DOB, input[name="form_DOB"]').first() : this.dob;
    const gender = context.locator ? context.locator('#form_sex, select[name="form_sex"]').first() : this.genderSelect;
    const save = context.locator ? context.locator('button:has-text("Save"), button:has-text("Create"), #create').first() : this.saveButton;

    if (await fn.isVisible({ timeout: 5000 }).catch(() => false)) {
      await fn.fill(data.firstName);
      await ln.fill(data.lastName);
      await dob.fill(data.dob);
      if (await gender.isVisible().catch(() => false)) {
        await gender.selectOption({ label: data.gender }).catch(async () => {
          await gender.selectOption(data.gender);
        });
      }
      this.logger.info('✅ Patient demographics filled');
      await this.screenshot(`patient-form-${data.lastName}`);
      // Do NOT actually save in demo to avoid data pollution - unless test explicitly wants
      // await save.click();
    } else {
      this.logger.warn('Patient demographics form not found - may need different navigation');
    }
  }

  async savePatient(): Promise<void> {
    if (await this.saveButton.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.saveButton.click();
      await this.waitForStable();
      this.logger.info('Save patient clicked');
    }
  }
}
