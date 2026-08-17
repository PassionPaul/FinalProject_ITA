import { expect, test } from '../../fixtures/api.fixture.js';
import {
  productListApiExpected,
  successfulApiRequestExpected
} from '../../test-data/expected/api.expected.js';
import { productSummaryExpectedData } from '../../test-data/expected/product.expected.js';

test(
  'API returns the product list',
  {
    tag: ['@api', '@products', '@smoke', '@critical', '@regression']
  },
  async ({ productsApi }) => {
    const { responseBody, requestSucceeded, httpStatus } =
      await productsApi.getProductList();

    expect(requestSucceeded).toBe(
      successfulApiRequestExpected.requestSucceeded
    );
    expect(httpStatus).toBe(successfulApiRequestExpected.httpStatus);
    expect(responseBody.responseCode).toBe(productListApiExpected.responseCode);
    expect(responseBody.products).toEqual(expect.any(Array));
    expect(responseBody.products.length).toBeGreaterThanOrEqual(
      productListApiExpected.minimumProductCount
    );

    for (const catalogProductData of responseBody.products) {
      expect.soft(catalogProductData).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          price: expect.any(String),
          brand: expect.any(String),
          category: expect.any(Object)
        })
      );
    }

    expect(responseBody.products).toContainEqual(
      expect.objectContaining(productSummaryExpectedData)
    );
  }
);
