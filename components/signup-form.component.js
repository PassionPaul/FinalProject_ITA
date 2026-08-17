import { expect } from '@playwright/test';
import { signupFormLocators } from '../locators/signup-form.locators.js';

export class SignupFormComponent {
  constructor(page) {
    this.locators = signupFormLocators(page);
  }

  async expectSignupFormVisible() {
    await expect(this.locators.signupFormTitle).toBeVisible();
  }

  async submitCredentials({ name: userName, email: userEmail }) {
    await this.locators.signupNameInput.fill(userName);
    await this.locators.signupEmailInput.fill(userEmail);
    await this.locators.signupButton.click();
  }
}
