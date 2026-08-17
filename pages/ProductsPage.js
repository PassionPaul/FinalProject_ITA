import { expect } from '@playwright/test';
import { ProductCardCollection } from '../components/product-card-collection.component.js';
import { BasePage } from './BasePage.js';
import {
  categoryProductsHeading,
  productsPageLocators
} from '../locators/products-page.locators.js';

export class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    this.locators = productsPageLocators(page);
    this.productCardCollection = new ProductCardCollection(page);
  }

  async expectProductsPageOpened() {
    await expect(this.page).toHaveURL(/\/products$/);
    await expect(this.locators.pageTitle).toBeVisible();
    await expect(this.locators.searchInput).toBeVisible();
  }

  async expectSingleSearchResult({ name: productName, price: productPrice }) {
    await expect(this.locators.searchResultsTitle).toBeVisible();
    await this.productCardCollection.expectProductCardCount(1);
    await this.productCardCollection
      .getProductCardByName(productName)
      .expectProductCardData({
        name: productName,
        price: productPrice
      });
  }

  async expectCategoryProducts({
    id: categoryId,
    section: categorySection,
    category: categoryName
  }) {
    await expect(this.page).toHaveURL(
      new RegExp(`/category_products/${categoryId}$`)
    );
    await expect(
      categoryProductsHeading(this.page, categorySection, categoryName)
    ).toBeVisible();
    await this.productCardCollection.expectAnyProductCardVisible();
  }

  async expectProductIsShown(productName) {
    await this.productCardCollection
      .getProductCardByName(productName)
      .expectProductCardShown();
  }

  async expectProductIsNotShown(productName) {
    await this.productCardCollection
      .getProductCardByName(productName)
      .expectProductCardNotShown();
  }

  async openProductDetailsByName(productName) {
    await this.productCardCollection
      .getProductCardByName(productName)
      .openProductDetails();
  }
}
