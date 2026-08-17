import { expect } from '@playwright/test';
import { CartProductComponent } from '../components/cart-product.component.js';
import { BasePage } from './BasePage.js';
import { cartPageLocators } from '../locators/cart-page.locators.js';

export class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.locators = cartPageLocators(page);
  }

  async expectCartPageOpened() {
    await expect(this.page).toHaveURL(/\/view_cart$/);
    await expect(this.locators.shoppingCartTitle).toBeVisible();
  }

  getCartProduct(productSearchData, productExpectedData) {
    return new CartProductComponent(
      this.page,
      productSearchData,
      productExpectedData
    );
  }

  async expectProductCount(expectedCount) {
    await expect(this.locators.cartProductRows).toHaveCount(expectedCount);
  }
}
