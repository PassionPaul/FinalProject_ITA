export function cartModalLocators(page) {
  const cartModalRoot = page.locator('#cartModal');

  return {
    cartModalRoot,
    viewCartLink: cartModalRoot.getByRole('link', { name: /View Cart/i })
  };
}
