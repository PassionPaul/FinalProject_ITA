import { test as baseTest } from '@playwright/test';
import { HeaderComponent } from '../components/header.component.js';
import { HomePage } from '../pages/index.js';

export const test = baseTest.extend({
  headerComponent: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  homePageSetup: [
    async ({ homePage, headerComponent }, use) => {
      await homePage.openHomePage();
      await homePage.expectHomePageOpened();
      await headerComponent.expectHeaderVisible();
      await use();
    },
    { auto: true }
  ],

  failureDiagnostics: [
    async ({ page }, use, testInfo) => {
      await use();

      if (testInfo.status !== testInfo.expectedStatus) {
        await testInfo.attach('final-url', {
          body: page.url(),
          contentType: 'text/plain'
        });
      }
    },
    { auto: true }
  ]
});
