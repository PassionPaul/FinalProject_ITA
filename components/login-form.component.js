import { expect } from '@playwright/test';
import { loginFormLocators } from '../locators/login-form.locators.js';

export class LoginFormComponent {
  constructor(page) {
    this.locators = loginFormLocators(page);
  }

  async expectLoginFormVisible() {
    await expect(this.locators.loginFormTitle).toBeVisible();
  }

  async submitCredentials({ email: userEmail, password: userPassword }) {
    await this.locators.loginEmailInput.fill(userEmail);
    await this.locators.loginPasswordInput.fill(userPassword);
    await this.locators.loginButton.click();
  }

  async expectLoginError() {
    await expect(this.locators.loginError).toBeVisible();
  }
}
