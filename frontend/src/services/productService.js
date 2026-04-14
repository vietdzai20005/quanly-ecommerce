import apiClient from './api';

export const fetchProducts = async (limit = 20, skip = 0, search = '') => {
  try {
    const response = await apiClient.get('/products', {
      params: { limit, skip, search },
    });
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch products: ${error.message}`);
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await apiClient.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch product: ${error.message}`);
  }
};

export default { fetchProducts, fetchProductById };
