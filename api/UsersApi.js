import { BaseApiClient } from './BaseApiClient.js';

export class UsersApi extends BaseApiClient {
  async verifyLogin({ email, password }) {
    return this.sendPostRequest('/api/verifyLogin', {
      form: { email, password }
    });
  }

  async createUser(userData) {
    return this.sendPostRequest('/api/createAccount', {
      form: userData
    });
  }

  async updateUser(userData) {
    return this.sendPutRequest('/api/updateAccount', {
      form: userData
    });
  }

  async deleteUser({ email, password }) {
    return this.sendDeleteRequest('/api/deleteAccount', {
      form: { email, password }
    });
  }

  async getUserByEmail(email) {
    return this.sendGetRequest('/api/getUserDetailByEmail', {
      params: { email }
    });
  }
}
