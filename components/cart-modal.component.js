import { expect } from '@playwright/test';
import { cartModalLocators } from '../locators/cart-modal.locators.js';
import { uiExpectedValues } from '../test-data/expected/ui.expected.js';

export class CartModalComponent {
  constructor(page) {
    this.locators = cartModalLocators(page);
  }

  async expectProductAdded() {
    await expect(this.locators.cartModalRoot).toBeVisible();
    await expect(this.locators.cartModalRoot).toContainText(
      uiExpectedValues.productAddedMessage
    );
  }

  async navigateToCartPage() {
    await this.locators.viewCartLink.click();
  }
}
