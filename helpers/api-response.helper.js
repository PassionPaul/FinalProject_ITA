export function hasExpectedApiResult(
  apiResult,
  expectedResponseCode,
  expectedHttpStatus = 200
) {
  return (
    apiResult.requestSucceeded &&
    apiResult.httpStatus === expectedHttpStatus &&
    apiResult.responseBody?.responseCode === expectedResponseCode
  );
}
