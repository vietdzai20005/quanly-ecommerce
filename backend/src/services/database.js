import pkg from 'pg';
const { Pool } = pkg;
import { config } from '../config/index.js';

// Create connection pool
const pool = new Pool(config.database);

// Handle pool errors
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

// Test connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Database connection failed:', err);
  } else {
    console.log('✅ Database connected successfully!');
    pool.end();
  }
});

// Export query function
export const query = (text, params) => {
  return pool.query(text, params);
};

// Export pool for advanced usage
export const getPool = () => pool;

export default pool;
