import { test as baseTest } from './catalog.fixture.js';
import { ProductDetailsPage } from '../pages/index.js';

export const test = baseTest.extend({
  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },

  searchProduct: async ({ productsPage }, use) => {
    await use(async (productSearchData, productExpectedData) => {
      await productsPage.locators.searchInput.fill(
        productSearchData.searchTerm
      );
      await productsPage.locators.searchButton.click();
      await productsPage.expectSingleSearchResult(productExpectedData);
    });
  },

  openProductFromSearch: async (
    { openProductsCatalog, searchProduct, productsPage, productDetailsPage },
    use
  ) => {
    await use(async (productSearchData, productExpectedData) => {
      await openProductsCatalog();
      await searchProduct(productSearchData, productExpectedData);
      await productsPage.openProductDetailsByName(productExpectedData.name);
      await productDetailsPage.expectProductDetailsPageOpened(
        productSearchData.id
      );
    });
  }
});
