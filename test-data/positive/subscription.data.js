import { createTestEmail } from '../../helpers/email-generation.helper.js';

export function createSubscriptionEmail() {
  return createTestEmail('subscription-test');
}
