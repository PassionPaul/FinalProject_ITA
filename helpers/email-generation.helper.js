import { createUniqueId } from './unique-id.helper.js';

export function createTestEmail(emailPrefix, uniqueId = createUniqueId()) {
  return `${emailPrefix}-${uniqueId}@example.com`;
}
