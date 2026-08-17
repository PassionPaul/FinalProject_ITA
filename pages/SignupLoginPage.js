import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class SignupLoginPage extends BasePage {
  async expectAuthPageOpened() {
    await expect(this.page).toHaveURL(/\/login$/);
  }
}
