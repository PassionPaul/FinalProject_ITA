export function registrationPageLocators(page) {
  return {
    accountInformationTitle: page.getByText('Enter Account Information', {
      exact: true
    }),
    genderMr: page.locator('#id_gender1'),
    genderMrs: page.locator('#id_gender2'),
    passwordInput: page.locator('#password'),
    daySelect: page.locator('#days'),
    monthSelect: page.locator('#months'),
    yearSelect: page.locator('#years'),
    newsletterCheckbox: page.locator('#newsletter'),
    offersCheckbox: page.locator('#optin'),
    firstNameInput: page.locator('#first_name'),
    lastNameInput: page.locator('#last_name'),
    companyInput: page.locator('#company'),
    addressInput: page.locator('#address1'),
    address2Input: page.locator('#address2'),
    countrySelect: page.locator('#country'),
    stateInput: page.locator('#state'),
    cityInput: page.locator('#city'),
    zipcodeInput: page.locator('#zipcode'),
    mobileNumberInput: page.locator('#mobile_number'),
    createAccountButton: page.getByRole('button', {
      name: 'Create Account'
    })
  };
}
