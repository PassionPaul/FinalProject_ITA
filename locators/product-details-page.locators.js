export function productDetailsPageLocators(page) {
  const productDetailsSection = page.locator('.product-information');

  return {
    productDetailsSection,
    productPriceText: productDetailsSection.locator('span span'),
    addToCartButton: productDetailsSection.getByRole('button', {
      name: /Add to cart/i
    })
  };
}

export function productDetailsHeading(productDetailsSection, productName) {
  return productDetailsSection.getByRole('heading', { name: productName });
}
