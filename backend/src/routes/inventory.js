import express from 'express';
import * as inventoryController from '../controllers/inventoryController.js';

const router = express.Router();

router.get('/', inventoryController.getInventory);
router.get('/total', inventoryController.getTotalInventory);
router.post('/', inventoryController.addInventory);
router.post('/reserve', inventoryController.reserveInventory);
router.post('/release', inventoryController.releaseInventory);
router.post('/transfer', inventoryController.transferInventory);

export default router;
