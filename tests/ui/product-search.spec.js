import { test } from '../../fixtures/product.fixture.js';
import { productExpectedData } from '../../test-data/expected/product.expected.js';
import { productSearchData } from '../../test-data/positive/product.data.js';

test(
  'user finds a product and opens its details page',
  {
    tag: ['@ui', '@search', '@smoke', '@critical', '@regression']
  },
  async ({ openProductFromSearch, productDetailsPage }) => {
    await test.step(`Find and open product ${productSearchData.searchTerm}`, async () => {
      await openProductFromSearch(productSearchData, productExpectedData);
    });

    await test.step('Verify the opened product data', async () => {
      await productDetailsPage.expectProductDetails(productExpectedData);
    });
  }
);
