import { hasExpectedApiResult } from '../helpers/api-response.helper.js';

export class UsersApiWorkflow {
  constructor(usersApi) {
    this.usersApi = usersApi;
  }

  async deleteUser(userData) {
    const deletionResponse = await this.usersApi.deleteUser(userData);

    if (!hasExpectedApiResult(deletionResponse, 200)) {
      throw new Error(
        `Failed to delete the test user: ${deletionResponse.responseBody?.message}`
      );
    }

    return deletionResponse;
  }

  async deleteUserIfExists(userData) {
    const userLookupResponse = await this.usersApi.getUserByEmail(
      userData.email
    );

    if (hasExpectedApiResult(userLookupResponse, 404)) {
      return false;
    }

    if (!hasExpectedApiResult(userLookupResponse, 200)) {
      throw new Error(
        `Failed to verify the test user: ${userLookupResponse.responseBody?.message}`
      );
    }

    await this.deleteUser(userData);
    return true;
  }
}
