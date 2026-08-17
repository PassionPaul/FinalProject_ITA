import { test } from '../../fixtures/cart.fixture.js';
import { productExpectedData } from '../../test-data/expected/product.expected.js';
import { uiExpectedValues } from '../../test-data/expected/ui.expected.js';
import { productSearchData } from '../../test-data/positive/product.data.js';

test(
  'user removes a product from the cart',
  {
    tag: ['@ui', '@cart', '@removal', '@regression']
  },
  async ({ openProductFromSearch, addProductAndOpenCart, cartPage }) => {
    await test.step('Add the product to the cart', async () => {
      await openProductFromSearch(productSearchData, productExpectedData);
      await addProductAndOpenCart();
      await cartPage.expectCartPageOpened();
      await cartPage
        .getCartProduct(productSearchData, productExpectedData)
        .expectCartProductData();
    });

    await test.step('Remove the product from the cart', async () => {
      await cartPage
        .getCartProduct(productSearchData, productExpectedData)
        .removeFromCart();
    });

    await test.step('Verify that the cart no longer contains the product', async () => {
      await cartPage
        .getCartProduct(productSearchData, productExpectedData)
        .expectProductRemoved();
      await cartPage.expectProductCount(uiExpectedValues.emptyCollectionCount);
    });
  }
);
