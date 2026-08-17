import { AccountStatusPage, RegistrationPage } from '../pages/index.js';
import { createUserData } from '../test-data/positive/user.data.js';
import { extendWithApiFixtures } from './api.fixture.js';
import { test as authBaseTest } from './auth.fixture.js';

const apiEnabledTest = extendWithApiFixtures(authBaseTest);

export const test = apiEnabledTest.extend({
  registrationUser: async ({ usersApiWorkflow }, use) => {
    const userData = createUserData();

    await use(userData);

    await usersApiWorkflow.deleteUserIfExists(userData);
  },

  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },

  accountStatusPage: async ({ page }, use) => {
    await use(new AccountStatusPage(page));
  },

  fillAndSubmitRegistration: async ({ registrationPage }, use) => {
    await use(async (userData) => {
      const selectedGenderRadio =
        userData.title === 'Mrs'
          ? registrationPage.locators.genderMrs
          : registrationPage.locators.genderMr;

      await selectedGenderRadio.check();
      await registrationPage.locators.passwordInput.fill(userData.password);
      await registrationPage.locators.daySelect.selectOption(
        userData.birth_date
      );
      await registrationPage.locators.monthSelect.selectOption(
        userData.birth_month
      );
      await registrationPage.locators.yearSelect.selectOption(
        userData.birth_year
      );
      await registrationPage.locators.newsletterCheckbox.check();
      await registrationPage.locators.offersCheckbox.check();
      await registrationPage.locators.firstNameInput.fill(userData.firstname);
      await registrationPage.locators.lastNameInput.fill(userData.lastname);
      await registrationPage.locators.companyInput.fill(userData.company);
      await registrationPage.locators.addressInput.fill(userData.address1);
      await registrationPage.locators.address2Input.fill(userData.address2);
      await registrationPage.locators.countrySelect.selectOption({
        label: userData.country
      });
      await registrationPage.locators.stateInput.fill(userData.state);
      await registrationPage.locators.cityInput.fill(userData.city);
      await registrationPage.locators.zipcodeInput.fill(userData.zipcode);
      await registrationPage.locators.mobileNumberInput.fill(
        userData.mobile_number
      );
      await registrationPage.locators.createAccountButton.click();
    });
  }
});
