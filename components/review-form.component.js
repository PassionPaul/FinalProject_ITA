import { expect } from '@playwright/test';
import { reviewFormLocators } from '../locators/review-form.locators.js';

export class ReviewFormComponent {
  constructor(page) {
    this.locators = reviewFormLocators(page);
  }

  async expectReviewFormVisible() {
    await expect(this.locators.reviewFormTitle).toBeVisible();
  }

  async submitReview({
    name: reviewerName,
    email: reviewerEmail,
    text: reviewText
  }) {
    await this.locators.reviewerNameInput.fill(reviewerName);
    await this.locators.reviewerEmailInput.fill(reviewerEmail);
    await this.locators.reviewTextInput.fill(reviewText);
    await this.locators.reviewSubmitButton.click();
  }

  async expectReviewSubmitted() {
    await expect(this.locators.reviewSuccessMessage).toBeVisible();
  }
}
