export function productsPageLocators(page) {
  return {
    pageTitle: page.getByRole('heading', { name: 'All Products' }),
    searchInput: page.getByPlaceholder('Search Product'),
    searchButton: page.locator('#submit_search'),
    searchResultsTitle: page.getByRole('heading', {
      name: 'Searched Products'
    })
  };
}

export function categoryProductsHeading(page, categorySection, categoryName) {
  return page.getByRole('heading', {
    name: `${categorySection} - ${categoryName} Products`,
    exact: true
  });
}
