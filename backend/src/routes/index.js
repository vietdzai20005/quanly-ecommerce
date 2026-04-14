import express from 'express';
import dashboardRoutes from './dashboard.js';
import productRoutes from './products.js';
import userRoutes from './users.js';
import orderRoutes from './orders.js';
import inventoryRoutes from './inventory.js';

const router = express.Router();

// API Routes
router.use('/api/dashboard', dashboardRoutes);
router.use('/api/products', productRoutes);
router.use('/api/users', userRoutes);
router.use('/api/orders', orderRoutes);
router.use('/api/inventory', inventoryRoutes);

// Health Check
router.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

export default router;
