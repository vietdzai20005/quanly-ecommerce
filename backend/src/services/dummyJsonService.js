import apiClient from './apiService.js';

// Fetch tất cả sản phẩm
export const getAllProducts = async (limit = 30, skip = 0, search = '') => {
  try {
    if (search) {
      const response = await apiClient.get(`/products/search`, {
        params: { q: search, limit, skip },
      });
      return response.data;
    }
    
    const response = await apiClient.get('/products', {
      params: { limit, skip },
    });
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch products: ${error.message}`);
  }
};

// Fetch một sản phẩm theo ID
export const getProductById = async (id) => {
  try {
    const response = await apiClient.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch product: ${error.message}`);
  }
};

// Fetch tất cả người dùng
export const getAllUsers = async (limit = 30, skip = 0) => {
  try {
    const response = await apiClient.get('/users', {
      params: { limit, skip },
    });
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch users: ${error.message}`);
  }
};

// Fetch tất cả carts
export const getAllCarts = async (limit = 30, skip = 0) => {
  try {
    const response = await apiClient.get('/carts', {
      params: { limit, skip },
    });
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch carts: ${error.message}`);
  }
};

export default {
  getAllProducts,
  getProductById,
  getAllUsers,
  getAllCarts,
};
