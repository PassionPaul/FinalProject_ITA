export function reviewFormLocators(page) {
  return {
    reviewFormTitle: page.getByRole('link', {
      name: 'Write Your Review',
      exact: true
    }),
    reviewerNameInput: page.getByPlaceholder('Your Name', { exact: true }),
    reviewerEmailInput: page.getByPlaceholder('Email Address', { exact: true }),
    reviewTextInput: page.getByPlaceholder('Add Review Here!', { exact: true }),
    reviewSubmitButton: page.getByRole('button', {
      name: 'Submit',
      exact: true
    }),
    reviewSuccessMessage: page.getByText('Thank you for your review.', {
      exact: true
    })
  };
}
