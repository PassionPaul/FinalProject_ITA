import { expect } from '@playwright/test';
import { subscriptionFormLocators } from '../locators/subscription-form.locators.js';
import { uiExpectedValues } from '../test-data/expected/ui.expected.js';

export class SubscriptionFormComponent {
  constructor(page) {
    this.locators = subscriptionFormLocators(page);
  }

  async scrollIntoView() {
    await this.locators.subscriptionFormTitle.scrollIntoViewIfNeeded();
  }

  async expectSubscriptionFormVisible() {
    await expect(this.locators.subscriptionFormTitle).toBeVisible();
  }

  async submitSubscription(subscriptionEmail) {
    await this.locators.subscriptionEmailInput.fill(subscriptionEmail);
    await this.locators.subscriptionButton.click();
  }

  async expectSubscriptionSucceeded() {
    await expect(this.locators.subscriptionSuccessMessage).toHaveText(
      uiExpectedValues.subscriptionSuccessMessage
    );
  }
}
