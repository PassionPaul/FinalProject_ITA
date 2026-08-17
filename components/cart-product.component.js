import { expect } from '@playwright/test';
import { cartProductLocators } from '../locators/cart-product.locators.js';

export class CartProductComponent {
  constructor(page, productSearchData, productExpectedData) {
    this.productExpectedData = productExpectedData;
    this.locators = cartProductLocators(page, productSearchData);
  }

  async expectCartProductData() {
    const {
      price: productPrice,
      quantity: productQuantity = 1,
      total: productTotal = productPrice
    } = this.productExpectedData;

    await expect(this.locators.productDescriptionLink).toBeVisible();
    await expect(this.locators.productPriceText).toContainText(productPrice);
    await expect(this.locators.productQuantityText).toHaveText(
      String(productQuantity)
    );
    await expect(this.locators.productTotalText).toContainText(productTotal);
  }

  async expectProductRemoved() {
    await expect(this.locators.cartProductRow).toHaveCount(0);
  }

  async removeFromCart() {
    await this.locators.removeProductButton.click();
  }
}
