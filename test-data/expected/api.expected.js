export const successfulApiRequestExpected = {
  requestSucceeded: true,
  httpStatus: 200
};

export const productListApiExpected = {
  responseCode: 200,
  minimumProductCount: 1
};

export const createUserApiExpectedResponse = {
  responseCode: 201,
  message: 'User created!'
};

export const validLoginApiExpectedResponse = {
  responseCode: 200,
  message: 'User exists!'
};

export const invalidLoginApiExpectedResponse = {
  responseCode: 404,
  message: 'User not found!'
};
