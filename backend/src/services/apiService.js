import axios from 'axios';
import { config } from '../config/index.js';

// Tạo instance axios cho DummyJSON API
export const apiClient = axios.create({
  baseURL: config.dummyJsonBaseUrl,
  timeout: 10000,
});

// Interceptor handle lỗi
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.message);
    throw new Error(`External API Error: ${error.message}`);
  }
);

export default apiClient;
