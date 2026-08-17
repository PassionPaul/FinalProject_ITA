import { test } from '../../fixtures/login.fixture.js';

test(
  'user logs in with valid credentials',
  {
    tag: [
      '@api',
      '@ui',
      '@hybrid',
      '@login',
      '@positive',
      '@smoke',
      '@critical',
      '@regression'
    ]
  },
  async ({
    headerComponent,
    loginFormComponent,
    registeredUser,
    openAuthPage
  }) => {
    await test.step('Open the login form', async () => {
      await openAuthPage();
    });

    await test.step('Enter valid user credentials', async () => {
      await loginFormComponent.submitCredentials(registeredUser);
    });

    await test.step('Verify successful login', async () => {
      await headerComponent.expectLoggedInAs(registeredUser.name);
    });
  }
);
