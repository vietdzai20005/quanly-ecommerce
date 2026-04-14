import * as inventoryService from '../services/inventoryService.js';

export const getInventory = async (req, res) => {
  try {
    const { limit = 30, offset = 0, warehouse } = req.query;
    
    if (warehouse) {
      const result = await inventoryService.getWarehouseInventory(warehouse);
      res.json({ inventory: result });
    } else {
      const result = await inventoryService.getAllInventory(parseInt(limit), parseInt(offset));
      res.json(result);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTotalInventory = async (req, res) => {
  try {
    const result = await inventoryService.getTotalInventory();
    res.json({ warehouses: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const addInventory = async (req, res) => {
  try {
    const result = await inventoryService.addInventory(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const reserveInventory = async (req, res) => {
  try {
    const { product_id, warehouse, quantity } = req.body;
    const result = await inventoryService.reserveInventory(product_id, warehouse, quantity);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const releaseInventory = async (req, res) => {
  try {
    const { product_id, warehouse, quantity } = req.body;
    const result = await inventoryService.releaseInventory(product_id, warehouse, quantity);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const transferInventory = async (req, res) => {
  try {
    const { product_id, from_warehouse, to_warehouse, quantity } = req.body;
    const result = await inventoryService.transferInventory(
      product_id,
      from_warehouse,
      to_warehouse,
      quantity
    );
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
