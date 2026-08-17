function escapeRegularExpression(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function productCardCollectionLocators(page) {
  return {
    productCardItems: page.locator('.features_items .product-image-wrapper')
  };
}

export function productCardByExactName(page, productCardItems, productName) {
  const exactProductNamePattern = new RegExp(
    `^\\s*${escapeRegularExpression(productName)}\\s*$`
  );
  const productNameText = page.locator('.productinfo p', {
    hasText: exactProductNamePattern
  });

  return productCardItems.filter({ has: productNameText });
}
