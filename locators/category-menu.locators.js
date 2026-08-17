export function categoryMenuLocators(page) {
  return {
    categoryAccordion: page.locator('#accordian')
  };
}

export function categoryOptionLocators(
  categoryAccordion,
  categorySection,
  categoryName
) {
  const categorySectionId = categorySection.replace(/\s+/g, '');

  return {
    categorySectionLink: categoryAccordion.locator(
      `.panel-title a[href="#${categorySectionId}"]`
    ),
    categoryLink: categoryAccordion
      .locator(`#${categorySectionId}`)
      .getByRole('link', { name: categoryName, exact: true })
  };
}
