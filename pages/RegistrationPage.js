import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { registrationPageLocators } from '../locators/registration-page.locators.js';

export class RegistrationPage extends BasePage {
  constructor(page) {
    super(page);
    this.locators = registrationPageLocators(page);
  }

  async expectRegistrationPageOpened() {
    await expect(this.page).toHaveURL(/\/signup$/);
    await expect(this.locators.accountInformationTitle).toBeVisible();
  }
}
