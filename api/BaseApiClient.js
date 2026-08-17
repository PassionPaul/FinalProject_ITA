export class BaseApiClient {
  constructor(apiRequestContext) {
    if (!apiRequestContext) {
      throw new Error('APIRequestContext is required');
    }

    this.apiRequestContext = apiRequestContext;
  }

  async sendGetRequest(endpointPath, requestOptions = {}) {
    return this.sendApiRequest('GET', endpointPath, requestOptions);
  }

  async sendPostRequest(endpointPath, requestOptions = {}) {
    return this.sendApiRequest('POST', endpointPath, requestOptions);
  }

  async sendPutRequest(endpointPath, requestOptions = {}) {
    return this.sendApiRequest('PUT', endpointPath, requestOptions);
  }

  async sendDeleteRequest(endpointPath, requestOptions = {}) {
    return this.sendApiRequest('DELETE', endpointPath, requestOptions);
  }

  async sendApiRequest(httpMethod, endpointPath, requestOptions = {}) {
    const apiResponse = await this.apiRequestContext.fetch(endpointPath, {
      method: httpMethod,
      ...requestOptions
    });
    const responseBody = await this.parseResponseBody(apiResponse);

    return {
      apiResponse,
      responseBody,
      httpStatus: apiResponse.status(),
      requestSucceeded: apiResponse.ok()
    };
  }

  async parseResponseBody(apiResponse) {
    const responseText = await apiResponse.text();

    if (!responseText) {
      return null;
    }

    try {
      return JSON.parse(responseText);
    } catch {
      return responseText;
    }
  }
}
