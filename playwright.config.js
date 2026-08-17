import { defineConfig, devices } from '@playwright/test';
import { environmentConfig } from './config/environment.config.js';

export default defineConfig({
  testDir: './tests',
  globalSetup: './scripts/prepare-reports.js',
  globalTeardown: './scripts/generate-allure-report.js',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          test_environment: environmentConfig.name,
          test_url: environmentConfig.baseUrl,
          configured_browsers: environmentConfig.configuredBrowserNames,
          node_version: process.version
        }
      }
    ]
  ],
  use: {
    baseURL: environmentConfig.baseUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    {
      name: environmentConfig.browserProjectName,
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: environmentConfig.firefoxProjectName,
      use: { ...devices['Desktop Firefox'] }
    }
  ]
});
