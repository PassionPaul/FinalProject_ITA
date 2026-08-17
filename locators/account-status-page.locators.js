export function accountStatusPageLocators(page) {
  return {
    accountCreatedTitle: page.getByText('Account Created!', { exact: true }),
    accountDeletedTitle: page.getByText('Account Deleted!', { exact: true }),
    continueButton: page.getByRole('link', { name: 'Continue' })
  };
}
