import { expect } from '@playwright/test';
import { test } from '../../fixtures/hybrid.fixture.js';
import {
  productListApiExpected,
  successfulApiRequestExpected
} from '../../test-data/expected/api.expected.js';
import {
  productExpectedData,
  productSummaryExpectedData
} from '../../test-data/expected/product.expected.js';
import { productSearchData } from '../../test-data/positive/product.data.js';

test(
  'product returned by API is available through UI',
  {
    tag: ['@api', '@ui', '@hybrid', '@products', '@regression']
  },
  async ({ productDetailsPage, productsApi, openProductFromSearch }) => {
    let apiProduct;
    let apiProductSearchData;
    let apiProductExpectedData;

    await test.step('Get the product through API', async () => {
      const { responseBody, requestSucceeded, httpStatus } =
        await productsApi.getProductList();

      expect(requestSucceeded).toBe(
        successfulApiRequestExpected.requestSucceeded
      );
      expect(httpStatus).toBe(successfulApiRequestExpected.httpStatus);
      expect(responseBody.responseCode).toBe(
        productListApiExpected.responseCode
      );

      apiProduct = responseBody.products.find(
        ({ id: productId }) => productId === productSearchData.id
      );

      expect(apiProduct).toEqual(
        expect.objectContaining(productSummaryExpectedData)
      );

      apiProductSearchData = {
        ...productSearchData,
        id: apiProduct.id,
        name: apiProduct.name,
        searchTerm: apiProduct.name
      };
      apiProductExpectedData = {
        ...productExpectedData,
        name: apiProduct.name,
        price: apiProduct.price
      };
    });

    await test.step('Find the returned product through UI', async () => {
      await openProductFromSearch(apiProductSearchData, apiProductExpectedData);
    });

    await test.step('Verify the product data in UI', async () => {
      await productDetailsPage.expectProductDetails(apiProductExpectedData);
    });
  }
);
