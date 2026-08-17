import { BaseApiClient } from './BaseApiClient.js';

export class ProductsApi extends BaseApiClient {
  async getProductList() {
    return this.sendGetRequest('/api/productsList');
  }

  async searchProducts(searchTerm) {
    return this.sendPostRequest('/api/searchProduct', {
      form: { search_product: searchTerm }
    });
  }

  async getBrandList() {
    return this.sendGetRequest('/api/brandsList');
  }
}
