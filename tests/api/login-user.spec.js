import { expect, test } from '../../fixtures/api.fixture.js';
import {
  successfulApiRequestExpected,
  validLoginApiExpectedResponse
} from '../../test-data/expected/api.expected.js';

test(
  'API authorizes a registered user',
  {
    tag: ['@api', '@users', '@login', '@smoke', '@critical', '@regression']
  },
  async ({ usersApi, registeredUser }) => {
    const { responseBody, requestSucceeded, httpStatus } =
      await usersApi.verifyLogin(registeredUser);

    expect(requestSucceeded).toBe(
      successfulApiRequestExpected.requestSucceeded
    );
    expect(httpStatus).toBe(successfulApiRequestExpected.httpStatus);
    expect(responseBody).toEqual(validLoginApiExpectedResponse);
  }
);
