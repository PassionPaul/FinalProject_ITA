export function subscriptionFormLocators(page) {
  const subscriptionFormRoot = page.locator('#footer');

  return {
    subscriptionFormTitle: subscriptionFormRoot.getByRole('heading', {
      name: 'Subscription',
      exact: true
    }),
    subscriptionEmailInput: subscriptionFormRoot.locator('#susbscribe_email'),
    subscriptionButton: subscriptionFormRoot.locator('#subscribe'),
    subscriptionSuccessMessage:
      subscriptionFormRoot.locator('#success-subscribe')
  };
}
