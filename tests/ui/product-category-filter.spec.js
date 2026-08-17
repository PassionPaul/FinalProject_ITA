import { test } from '../../fixtures/catalog.fixture.js';
import { categoryExpectedDataByCaseId } from '../../test-data/expected/category.expected.js';
import { categorySelectionData } from '../../test-data/positive/category.data.js';

for (const categorySelection of categorySelectionData) {
  const categoryExpectedData =
    categoryExpectedDataByCaseId[categorySelection.caseId];

  test(
    `product filtering: ${categorySelection.section} → ${categorySelection.category}`,
    {
      tag: ['@ui', '@category', '@regression']
    },
    async ({ openProductsCatalog, categoryMenuComponent, productsPage }) => {
      await test.step('Open the product catalog', async () => {
        await openProductsCatalog();
      });

      await test.step(`Select category ${categorySelection.section} → ${categorySelection.category}`, async () => {
        await categoryMenuComponent.selectCategory(categorySelection);
      });

      await test.step('Verify products in the selected category', async () => {
        await productsPage.expectCategoryProducts({
          ...categorySelection,
          ...categoryExpectedData
        });
        await productsPage.expectProductIsShown(
          categoryExpectedData.expectedProduct
        );
        await productsPage.expectProductIsNotShown(
          categoryExpectedData.excludedProduct
        );
      });
    }
  );
}
