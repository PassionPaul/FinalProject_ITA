import { productSearchData } from '../positive/product.data.js';

export const productExpectedData = {
  name: productSearchData.name,
  price: 'Rs. 500',
  category: 'Women > Tops',
  availability: 'In Stock',
  quantity: 1,
  total: 'Rs. 500'
};

export const productSummaryExpectedData = {
  id: productSearchData.id,
  name: productExpectedData.name,
  price: productExpectedData.price
};
