import { expect, test } from '../../fixtures/api.fixture.js';
import {
  createUserApiExpectedResponse,
  successfulApiRequestExpected
} from '../../test-data/expected/api.expected.js';
import { createUserData } from '../../test-data/positive/user.data.js';

test(
  'API creates a new user',
  {
    tag: ['@api', '@users', '@create', '@regression']
  },
  async ({ createUserWithCleanup }) => {
    const userData = createUserData();
    const { responseBody, requestSucceeded, httpStatus } =
      await createUserWithCleanup(userData);

    expect(requestSucceeded).toBe(
      successfulApiRequestExpected.requestSucceeded
    );
    expect(httpStatus).toBe(successfulApiRequestExpected.httpStatus);
    expect(responseBody).toEqual(createUserApiExpectedResponse);
  }
);
