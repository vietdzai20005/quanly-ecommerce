import { query } from './database.js';

// Get all inventory
export const getAllInventory = async (limit = 30, offset = 0) => {
  try {
    const result = await query(
      `SELECT i.*, p.name as product_name 
       FROM inventory i 
       LEFT JOIN products p ON i.product_id = p.id 
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    const countResult = await query('SELECT COUNT(*) FROM inventory');
    return {
      inventory: result.rows,
      total: parseInt(countResult.rows[0].count),
      limit,
      offset,
    };
  } catch (error) {
    throw new Error(`Failed to fetch inventory: ${error.message}`);
  }
};

// Get warehouse inventory
export const getWarehouseInventory = async (warehouse) => {
  try {
    const result = await query(
      `SELECT i.*, p.name as product_name 
       FROM inventory i 
       LEFT JOIN products p ON i.product_id = p.id 
       WHERE i.warehouse = $1`,
      [warehouse]
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Failed to fetch warehouse inventory: ${error.message}`);
  }
};

// Get total inventory by warehouse
export const getTotalInventory = async () => {
  try {
    const result = await query(`
      SELECT 
        warehouse,
        SUM(quantity) as total,
        SUM(reserved) as reserved,
        SUM(quantity - reserved) as available
      FROM inventory
      GROUP BY warehouse
    `);
    return result.rows;
  } catch (error) {
    throw new Error(`Failed to fetch total inventory: ${error.message}`);
  }
};

// Add inventory
export const addInventory = async (inventoryData) => {
  const { product_id, warehouse, quantity } = inventoryData;
  try {
    // Check if exists
    const existing = await query(
      'SELECT * FROM inventory WHERE product_id = $1 AND warehouse = $2',
      [product_id, warehouse]
    );
    
    if (existing.rows.length > 0) {
      // Update
      const result = await query(
        'UPDATE inventory SET quantity = quantity + $1 WHERE product_id = $2 AND warehouse = $3 RETURNING *',
        [quantity, product_id, warehouse]
      );
      return result.rows[0];
    } else {
      // Create
      const result = await query(
        'INSERT INTO inventory (product_id, warehouse, quantity) VALUES ($1, $2, $3) RETURNING *',
        [product_id, warehouse, quantity]
      );
      return result.rows[0];
    }
  } catch (error) {
    throw new Error(`Failed to add inventory: ${error.message}`);
  }
};

// Reserve inventory
export const reserveInventory = async (product_id, warehouse, quantity) => {
  try {
    const result = await query(
      'UPDATE inventory SET reserved = reserved + $1 WHERE product_id = $2 AND warehouse = $3 RETURNING *',
      [quantity, product_id, warehouse]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to reserve inventory: ${error.message}`);
  }
};

// Release reserved inventory
export const releaseInventory = async (product_id, warehouse, quantity) => {
  try {
    const result = await query(
      'UPDATE inventory SET reserved = GREATEST(0, reserved - $1) WHERE product_id = $2 AND warehouse = $3 RETURNING *',
      [quantity, product_id, warehouse]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to release inventory: ${error.message}`);
  }
};

// Transfer inventory between warehouses
export const transferInventory = async (product_id, fromWarehouse, toWarehouse, quantity) => {
  try {
    // Decrease from source
    await query(
      'UPDATE inventory SET quantity = quantity - $1 WHERE product_id = $2 AND warehouse = $3',
      [quantity, product_id, fromWarehouse]
    );
    
    // Increase to destination
    const result = await query(
      'UPDATE inventory SET quantity = quantity + $1 WHERE product_id = $2 AND warehouse = $3 RETURNING *',
      [quantity, product_id, toWarehouse]
    );
    
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to transfer inventory: ${error.message}`);
  }
};
