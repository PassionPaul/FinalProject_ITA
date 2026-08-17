export function cartPageLocators(page) {
  return {
    cartProductRows: page.locator('#cart_info_table tbody tr'),
    shoppingCartTitle: page.getByText('Shopping Cart', { exact: true })
  };
}
