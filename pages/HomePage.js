import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  async openHomePage() {
    await this.page.goto('/');
  }

  async expectHomePageOpened() {
    await expect(this.page).toHaveTitle('Automation Exercise');
  }
}
