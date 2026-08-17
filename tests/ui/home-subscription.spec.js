import { test } from '../../fixtures/subscription.fixture.js';
import { createSubscriptionEmail } from '../../test-data/positive/subscription.data.js';

test(
  'user subscribes on the home page',
  {
    tag: ['@ui', '@subscription', '@regression']
  },
  async ({ subscriptionFormComponent }) => {
    await test.step('Open the subscription section', async () => {
      await subscriptionFormComponent.scrollIntoView();
      await subscriptionFormComponent.expectSubscriptionFormVisible();
    });

    await test.step('Enter an email and subscribe', async () => {
      await subscriptionFormComponent.submitSubscription(
        createSubscriptionEmail()
      );
    });

    await test.step('Verify successful subscription', async () => {
      await subscriptionFormComponent.expectSubscriptionSucceeded();
    });
  }
);
