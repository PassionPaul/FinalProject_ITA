import { ReviewFormComponent } from '../components/review-form.component.js';
import { test as baseTest } from './product.fixture.js';

export const test = baseTest.extend({
  reviewFormComponent: async ({ page }, use) => {
    await use(new ReviewFormComponent(page));
  }
});
