import { test } from '../../fixtures/registration.fixture.js';

test(
  'user registers a new account',
  {
    tag: ['@ui', '@registration', '@smoke', '@critical', '@regression']
  },
  async ({
    headerComponent,
    signupFormComponent,
    registrationPage,
    accountStatusPage,
    registrationUser,
    openAuthPage,
    fillAndSubmitRegistration
  }) => {
    await test.step('Open the registration form', async () => {
      await openAuthPage();
    });

    await test.step('Enter a name and unique email', async () => {
      await signupFormComponent.submitCredentials(registrationUser);
      await registrationPage.expectRegistrationPageOpened();
    });

    await test.step('Complete the form and create the account', async () => {
      await fillAndSubmitRegistration(registrationUser);
      await accountStatusPage.expectAccountCreated();
    });

    await test.step('Continue and verify authorization', async () => {
      await accountStatusPage.clickContinueButton();
      await headerComponent.expectLoggedInAs(registrationUser.name);
    });

    await test.step('Delete the test account', async () => {
      await headerComponent.deleteCurrentAccount();
      await accountStatusPage.expectAccountDeleted();
      await accountStatusPage.clickContinueButton();
    });
  }
);
