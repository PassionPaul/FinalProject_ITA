const defaultSiteUrl = 'https://www.automationexercise.com';

const environmentBaseUrlVariables = Object.freeze({
  dev: 'DEV_BASE_URL',
  test: 'TEST_BASE_URL',
  stage: 'STAGE_BASE_URL'
});

const environmentName = (process.env.TEST_ENV ?? 'test').toLowerCase();
const environmentBaseUrlVariable = environmentBaseUrlVariables[environmentName];

if (!environmentBaseUrlVariable) {
  throw new Error(
    `Unsupported TEST_ENV "${environmentName}". Use dev, test, or stage.`
  );
}

export const environmentConfig = Object.freeze({
  name: environmentName,
  baseUrl:
    process.env.BASE_URL ??
    process.env[environmentBaseUrlVariable] ??
    defaultSiteUrl,
  browserProjectName: 'chromium',
  firefoxProjectName: 'firefox',
  configuredBrowserNames: 'Chromium, Firefox'
});
