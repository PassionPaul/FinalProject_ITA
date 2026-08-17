import { test } from '../../fixtures/cart.fixture.js';
import { productExpectedData } from '../../test-data/expected/product.expected.js';
import { uiExpectedValues } from '../../test-data/expected/ui.expected.js';
import { productSearchData } from '../../test-data/positive/product.data.js';

test(
  'user adds a product to the cart',
  {
    tag: ['@ui', '@cart', '@smoke', '@critical', '@regression']
  },
  async ({ openProductFromSearch, addProductAndOpenCart, cartPage }) => {
    await test.step('Find and open the product', async () => {
      await openProductFromSearch(productSearchData, productExpectedData);
    });

    await test.step('Add the product to the cart', async () => {
      await addProductAndOpenCart();
    });

    await test.step('Verify the product in the cart', async () => {
      await cartPage.expectCartPageOpened();
      await cartPage.expectProductCount(uiExpectedValues.singleItemCount);
      await cartPage
        .getCartProduct(productSearchData, productExpectedData)
        .expectCartProductData();
    });
  }
);
