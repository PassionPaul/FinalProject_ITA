import { expect, test } from '../../fixtures/api.fixture.js';
import {
  invalidLoginApiExpectedResponse,
  successfulApiRequestExpected
} from '../../test-data/expected/api.expected.js';
import { invalidLoginCredentials } from '../../test-data/negative/user.data.js';

test(
  'API rejects login with invalid credentials',
  {
    tag: ['@api', '@users', '@negative', '@regression']
  },
  async ({ usersApi }) => {
    const { responseBody, requestSucceeded, httpStatus } =
      await usersApi.verifyLogin(invalidLoginCredentials);

    expect(requestSucceeded).toBe(
      successfulApiRequestExpected.requestSucceeded
    );
    expect(httpStatus).toBe(successfulApiRequestExpected.httpStatus);
    expect(responseBody).toEqual(invalidLoginApiExpectedResponse);
  }
);
