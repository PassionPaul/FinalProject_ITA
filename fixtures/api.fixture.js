import { test as baseTest } from '@playwright/test';
import { ProductsApi } from '../api/ProductsApi.js';
import { UsersApi } from '../api/UsersApi.js';
import { UsersApiWorkflow } from '../api/UsersApiWorkflow.js';
import { hasExpectedApiResult } from '../helpers/api-response.helper.js';
import { createUserData } from '../test-data/positive/user.data.js';

export const apiFixtures = {
  productsApi: async ({ request }, use) => {
    await use(new ProductsApi(request));
  },

  usersApi: async ({ request }, use) => {
    await use(new UsersApi(request));
  },

  usersApiWorkflow: async ({ usersApi }, use) => {
    await use(new UsersApiWorkflow(usersApi));
  },

  createUserWithCleanup: async ({ usersApi, usersApiWorkflow }, use) => {
    const createdUserDataList = [];

    await use(async (userData) => {
      const creationResponse = await usersApi.createUser(userData);

      if (hasExpectedApiResult(creationResponse, 201)) {
        createdUserDataList.push(userData);
      }

      return creationResponse;
    });

    for (const createdUserData of createdUserDataList.reverse()) {
      await usersApiWorkflow.deleteUser(createdUserData);
    }
  },

  registeredUser: async ({ createUserWithCleanup }, use) => {
    const userData = createUserData();
    const creationResponse = await createUserWithCleanup(userData);

    if (!hasExpectedApiResult(creationResponse, 201)) {
      throw new Error(
        `Failed to create the test user: ${creationResponse.responseBody.message}`
      );
    }

    await use(userData);
  }
};

export const test = baseTest.extend(apiFixtures);

export function extendWithApiFixtures(testType) {
  return testType.extend(apiFixtures);
}

export { expect } from '@playwright/test';
