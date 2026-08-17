import { test } from '../../fixtures/base.fixture.js';

test(
  'application home page opens',
  {
    tag: ['@ui', '@smoke', '@critical', '@regression']
  },
  async ({ headerComponent }) => {
    await headerComponent.expectMainNavigationVisible();
  }
);
