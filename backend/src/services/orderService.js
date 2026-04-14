import { query } from './database.js';

// Get all orders
export const getAllOrders = async (limit = 30, offset = 0) => {
  try {
    const result = await query(
      `SELECT o.id, o.user_id, u.name as customer, o.total, o.status, o.created_at 
       FROM orders o 
       LEFT JOIN users u ON o.user_id = u.id 
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    const countResult = await query('SELECT COUNT(*) FROM orders');
    return {
      orders: result.rows,
      total: parseInt(countResult.rows[0].count),
      limit,
      offset,
    };
  } catch (error) {
    throw new Error(`Failed to fetch orders: ${error.message}`);
  }
};

// Get order by ID
export const getOrderById = async (id) => {
  try {
    const orderResult = await query(
      `SELECT o.*, u.name as customer, u.email 
       FROM orders o 
       LEFT JOIN users u ON o.user_id = u.id 
       WHERE o.id = $1`,
      [id]
    );
    
    const itemsResult = await query(
      `SELECT oi.*, p.name as product_name 
       FROM order_items oi 
       LEFT JOIN products p ON oi.product_id = p.id 
       WHERE oi.order_id = $1`,
      [id]
    );
    
    return {
      ...orderResult.rows[0],
      items: itemsResult.rows,
    };
  } catch (error) {
    throw new Error(`Failed to fetch order: ${error.message}`);
  }
};

// Create order
export const createOrder = async (orderData) => {
  const { user_id, total, status = 'pending', items } = orderData;
  try {
    // Insert order
    const orderResult = await query(
      'INSERT INTO orders (user_id, total, status) VALUES ($1, $2, $3) RETURNING *',
      [user_id, total, status]
    );
    const orderId = orderResult.rows[0].id;
    
    // Insert order items
    if (items && items.length > 0) {
      for (const item of items) {
        await query(
          'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
          [orderId, item.product_id, item.quantity, item.price]
        );
      }
    }
    
    return { ...orderResult.rows[0], items };
  } catch (error) {
    throw new Error(`Failed to create order: ${error.message}`);
  }
};

// Update order status
export const updateOrderStatus = async (id, status) => {
  try {
    const result = await query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to update order: ${error.message}`);
  }
};

// Get order statistics
export const getOrderStats = async () => {
  try {
    const stats = await query(`
      SELECT 
        COUNT(*) as total_orders,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending,
        COUNT(CASE WHEN status = 'processing' THEN 1 END) as processing,
        COUNT(CASE WHEN status = 'shipped' THEN 1 END) as shipped,
        COUNT(CASE WHEN status = 'delivered' THEN 1 END) as delivered,
        SUM(total) as total_revenue
      FROM orders
    `);
    return stats.rows[0];
  } catch (error) {
    throw new Error(`Failed to fetch order stats: ${error.message}`);
  }
};
