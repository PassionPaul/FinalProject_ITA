export function signupFormLocators(page) {
  const signupFormRoot = page.locator('.signup-form');

  return {
    signupFormTitle: signupFormRoot.getByText('New User Signup!', {
      exact: true
    }),
    signupNameInput: signupFormRoot.getByPlaceholder('Name'),
    signupEmailInput: signupFormRoot.getByPlaceholder('Email Address'),
    signupButton: signupFormRoot.getByRole('button', { name: 'Signup' })
  };
}
