const productCardSelectors = {
  name: '.productinfo p',
  price: '.productinfo h2'
};

export function productCardLocators(componentRoot) {
  return {
    productNameText: componentRoot.locator(productCardSelectors.name),
    productPriceText: componentRoot.locator(productCardSelectors.price),
    viewProductLink: componentRoot.getByRole('link', { name: /View Product/i })
  };
}
