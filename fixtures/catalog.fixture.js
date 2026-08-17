import { CategoryMenuComponent } from '../components/category-menu.component.js';
import { test as baseTest } from './base.fixture.js';
import { ProductsPage } from '../pages/index.js';

export const test = baseTest.extend({
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  categoryMenuComponent: async ({ page }, use) => {
    await use(new CategoryMenuComponent(page));
  },

  openProductsCatalog: async ({ headerComponent, productsPage }, use) => {
    await use(async () => {
      await headerComponent.navigateToProductsCatalog();
      await productsPage.expectProductsPageOpened();
    });
  }
});
