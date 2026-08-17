import { test } from '../../fixtures/auth.fixture.js';
import { invalidLoginCredentials } from '../../test-data/negative/user.data.js';

test(
  'user cannot log in with invalid credentials',
  { tag: ['@ui', '@login', '@negative', '@regression'] },
  async ({ loginFormComponent, openAuthPage }) => {
    await test.step('Open the login form', async () => {
      await openAuthPage();
    });

    await test.step('Enter invalid user credentials', async () => {
      await loginFormComponent.submitCredentials(invalidLoginCredentials);
    });

    await test.step('Verify the error message', async () => {
      await loginFormComponent.expectLoginError();
    });
  }
);
