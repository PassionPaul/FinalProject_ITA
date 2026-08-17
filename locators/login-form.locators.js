export function loginFormLocators(page) {
  const loginFormRoot = page.locator('.login-form');

  return {
    loginFormTitle: loginFormRoot.getByText('Login to your account', {
      exact: true
    }),
    loginEmailInput: loginFormRoot.getByPlaceholder('Email Address'),
    loginPasswordInput: loginFormRoot.getByPlaceholder('Password'),
    loginButton: loginFormRoot.getByRole('button', { name: 'Login' }),
    loginError: loginFormRoot.getByText(
      'Your email or password is incorrect!',
      { exact: true }
    )
  };
}
