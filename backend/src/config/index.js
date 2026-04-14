import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  dummyJsonBaseUrl: process.env.DUMMY_JSON_BASE_URL || 'https://dummyjson.com',
  
  // PostgreSQL Configuration
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'viet27345',
    database: process.env.DB_NAME || 'quanly_ecommerce',
  },
};

export default config;
