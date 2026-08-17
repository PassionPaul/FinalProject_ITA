import { test } from '../../fixtures/review.fixture.js';
import { productExpectedData } from '../../test-data/expected/product.expected.js';
import { productSearchData } from '../../test-data/positive/product.data.js';
import { createProductReview } from '../../test-data/positive/review.data.js';

test(
  'user adds a product review',
  {
    tag: ['@ui', '@review', '@regression']
  },
  async ({ reviewFormComponent, openProductFromSearch }) => {
    await test.step('Open the product page', async () => {
      await openProductFromSearch(productSearchData, productExpectedData);
      await reviewFormComponent.expectReviewFormVisible();
    });

    await test.step('Fill in and submit the review', async () => {
      await reviewFormComponent.submitReview(createProductReview());
    });

    await test.step('Verify successful review submission', async () => {
      await reviewFormComponent.expectReviewSubmitted();
    });
  }
);
