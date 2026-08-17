import { expect } from '@playwright/test';
import {
  headerLocators,
  loggedInAsLocator
} from '../locators/header.locators.js';

export class HeaderComponent {
  constructor(page) {
    this.locators = headerLocators(page);
  }

  async expectHeaderVisible() {
    await expect(this.locators.headerRoot).toBeVisible();
    await expect(this.locators.homeLink).toBeVisible();
  }

  async expectMainNavigationVisible() {
    await expect(this.locators.productsLink).toBeVisible();
    await expect(this.locators.signupLoginLink).toBeVisible();
  }

  async navigateToProductsCatalog() {
    await this.locators.productsLink.click();
  }

  async navigateToAuthPage() {
    await this.locators.signupLoginLink.click();
  }

  async expectLoggedInAs(userName) {
    await expect(
      loggedInAsLocator(this.locators.headerRoot, userName)
    ).toBeVisible();
  }

  async deleteCurrentAccount() {
    await this.locators.deleteAccountLink.click();
  }
}
