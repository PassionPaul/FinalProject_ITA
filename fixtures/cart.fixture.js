import { CartModalComponent } from '../components/cart-modal.component.js';
import { test as baseTest } from './product.fixture.js';
import { CartPage } from '../pages/index.js';

export const test = baseTest.extend({
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  cartModalComponent: async ({ page }, use) => {
    await use(new CartModalComponent(page));
  },

  addProductAndOpenCart: async (
    { productDetailsPage, cartModalComponent },
    use
  ) => {
    await use(async () => {
      await productDetailsPage.locators.addToCartButton.click();
      await cartModalComponent.expectProductAdded();
      await cartModalComponent.navigateToCartPage();
    });
  }
});
