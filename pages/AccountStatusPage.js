import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { accountStatusPageLocators } from '../locators/account-status-page.locators.js';

export class AccountStatusPage extends BasePage {
  constructor(page) {
    super(page);
    this.locators = accountStatusPageLocators(page);
  }

  async expectAccountCreated() {
    await expect(this.page).toHaveURL(/\/account_created$/);
    await expect(this.locators.accountCreatedTitle).toBeVisible();
  }

  async expectAccountDeleted() {
    await expect(this.page).toHaveURL(/\/delete_account$/);
    await expect(this.locators.accountDeletedTitle).toBeVisible();
  }

  async clickContinueButton() {
    await this.locators.continueButton.click();
  }
}
