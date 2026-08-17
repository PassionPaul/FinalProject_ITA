import { SubscriptionFormComponent } from '../components/subscription-form.component.js';
import { test as baseTest } from './base.fixture.js';

export const test = baseTest.extend({
  subscriptionFormComponent: async ({ page }, use) => {
    await use(new SubscriptionFormComponent(page));
  }
});
