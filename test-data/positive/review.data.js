import { createTestEmail } from '../../helpers/email-generation.helper.js';
import { createUniqueId } from '../../helpers/unique-id.helper.js';

export function createProductReview() {
  const uniqueId = createUniqueId();

  return {
    name: 'Product Reviewer',
    email: createTestEmail('review-test', uniqueId),
    text: `Automated product review ${uniqueId}`
  };
}
