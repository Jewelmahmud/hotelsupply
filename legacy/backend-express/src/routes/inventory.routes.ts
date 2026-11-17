import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware';
import {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
  createVendor,
  getVendors,
  createPurchaseOrder,
  getPurchaseOrders,
  createStockTransfer,
  getStockTransfers,
} from '../controllers/inventory.controller';

const router = Router();

// Item routes
router.post('/items', authenticate, authorize('admin', 'manager', 'store_manager'), createItem);
router.get('/items', authenticate, getItems);
router.get('/items/:id', authenticate, getItemById);
router.put('/items/:id', authenticate, authorize('admin', 'manager', 'store_manager'), updateItem);
router.delete('/items/:id', authenticate, authorize('admin', 'store_manager'), deleteItem);

// Vendor routes
router.post('/vendors', authenticate, authorize('admin', 'manager', 'store_manager'), createVendor);
router.get('/vendors', authenticate, getVendors);

// Purchase order routes
router.post('/purchase-orders', authenticate, authorize('admin', 'manager', 'store_manager'), createPurchaseOrder);
router.get('/purchase-orders', authenticate, getPurchaseOrders);

// Stock transfer routes
router.post('/transfers', authenticate, authorize('admin', 'manager', 'store_manager'), createStockTransfer);
router.get('/transfers', authenticate, getStockTransfers);

export default router;

