export function cartProductLocators(
  page,
  { id: productId, name: productName }
) {
  const cartProductRow = page.locator(`#product-${productId}`);

  return {
    cartProductRow,
    productDescriptionLink: cartProductRow
      .locator('.cart_description')
      .getByRole('link', { name: productName }),
    productPriceText: cartProductRow.locator('.cart_price'),
    productQuantityText: cartProductRow.locator('.cart_quantity'),
    productTotalText: cartProductRow.locator('.cart_total'),
    removeProductButton: cartProductRow.locator('.cart_quantity_delete')
  };
}
