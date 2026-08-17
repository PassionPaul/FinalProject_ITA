export function headerLocators(page) {
  const headerRoot = page.locator('header');

  return {
    headerRoot,
    homeLink: headerRoot.getByRole('link', { name: /Home/i }),
    productsLink: headerRoot.getByRole('link', { name: /Products/i }),
    signupLoginLink: headerRoot.getByRole('link', {
      name: /Signup \/ Login/i
    }),
    deleteAccountLink: headerRoot.getByRole('link', {
      name: /Delete Account/i
    })
  };
}

export function loggedInAsLocator(headerRoot, userName) {
  return headerRoot.getByText(`Logged in as ${userName}`, { exact: true });
}
