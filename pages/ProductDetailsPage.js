import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import {
  productDetailsHeading,
  productDetailsPageLocators
} from '../locators/product-details-page.locators.js';

export class ProductDetailsPage extends BasePage {
  constructor(page) {
    super(page);
    this.locators = productDetailsPageLocators(page);
  }

  async expectProductDetailsPageOpened(productId) {
    await expect(this.page).toHaveURL(
      new RegExp(`/product_details/${productId}$`)
    );
  }

  async expectProductDetails({
    name: productName,
    price: productPrice,
    category: productCategory,
    availability: productAvailability = 'In Stock'
  }) {
    await expect(
      productDetailsHeading(this.locators.productDetailsSection, productName)
    ).toBeVisible();
    await expect(this.locators.productDetailsSection).toContainText(
      `Category: ${productCategory}`
    );
    await expect(this.locators.productPriceText).toHaveText(productPrice);
    await expect(this.locators.productDetailsSection).toContainText(
      `Availability: ${productAvailability}`
    );
  }
}
