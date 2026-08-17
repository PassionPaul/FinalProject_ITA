import {
  categoryMenuLocators,
  categoryOptionLocators
} from '../locators/category-menu.locators.js';

export class CategoryMenuComponent {
  constructor(page) {
    this.locators = categoryMenuLocators(page);
  }

  async selectCategory({ section: categorySection, category: categoryName }) {
    const { categorySectionLink, categoryLink } = categoryOptionLocators(
      this.locators.categoryAccordion,
      categorySection,
      categoryName
    );

    await categorySectionLink.click();
    await categoryLink.click();
  }
}
