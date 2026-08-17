import { expect } from '@playwright/test';
import { ProductCardComponent } from './product-card.component.js';
import {
  productCardByExactName,
  productCardCollectionLocators
} from '../locators/product-card-collection.locators.js';

export class ProductCardCollection {
  constructor(page) {
    this.page = page;
    this.locators = productCardCollectionLocators(page);
  }

  getProductCardByName(productName) {
    const productCardRoot = productCardByExactName(
      this.page,
      this.locators.productCardItems,
      productName
    );

    return new ProductCardComponent(productCardRoot);
  }

  async expectProductCardCount(expectedCount) {
    await expect(this.locators.productCardItems).toHaveCount(expectedCount);
  }

  async expectAnyProductCardVisible() {
    await expect(this.locators.productCardItems.first()).toBeVisible();
  }
}
