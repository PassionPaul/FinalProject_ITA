import { expect } from '@playwright/test';
import { productCardLocators } from '../locators/product-card.locators.js';
import { uiExpectedValues } from '../test-data/expected/ui.expected.js';

export class ProductCardComponent {
  constructor(componentRoot) {
    this.componentRoot = componentRoot;
    this.locators = productCardLocators(componentRoot);
  }

  async expectProductCardData({ name: productName, price: productPrice }) {
    await expect(this.locators.productNameText).toHaveText(productName);
    await expect(this.locators.productPriceText).toHaveText(productPrice);
  }

  async expectProductCardShown() {
    await expect(this.componentRoot).toHaveCount(
      uiExpectedValues.singleItemCount
    );
    await expect(this.componentRoot).toBeVisible();
  }

  async expectProductCardNotShown() {
    await expect(this.componentRoot).toHaveCount(
      uiExpectedValues.emptyCollectionCount
    );
  }

  async openProductDetails() {
    await this.locators.viewProductLink.click();
  }
}
