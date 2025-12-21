import { Response } from 'express';
import { query } from '../config/database';
import { logger } from '../utils/logger';
import { AuthRequest } from '../middleware/auth.middleware';

export const createItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, description, category, unit, stock_quantity, min_stock_level, unit_price, store_type } = req.body;
    const result = await query(
      'INSERT INTO inventory_items (name, description, category, unit, stock_quantity, min_stock_level, unit_price, store_type) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [name, description, category, unit, stock_quantity, min_stock_level, unit_price, store_type]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Create item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getItems = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await query('SELECT * FROM inventory_items ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    logger.error('Get items error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getItemById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await query('SELECT * FROM inventory_items WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Item not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Get item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, description, category, unit, stock_quantity, min_stock_level, unit_price } = req.body;
    const result = await query(
      'UPDATE inventory_items SET name = $1, description = $2, category = $3, unit = $4, stock_quantity = $5, min_stock_level = $6, unit_price = $7, updated_at = NOW() WHERE id = $8 RETURNING *',
      [name, description, category, unit, stock_quantity, min_stock_level, unit_price, id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Item not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Update item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await query('DELETE FROM inventory_items WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Item not found' });
      return;
    }
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    logger.error('Delete item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createVendor = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, contact_person, email, phone, address } = req.body;
    const result = await query(
      'INSERT INTO vendors (name, contact_person, email, phone, address) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, contact_person, email, phone, address]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Create vendor error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getVendors = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await query('SELECT * FROM vendors ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    logger.error('Get vendors error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createPurchaseOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { vendor_id, items, total_amount, order_date } = req.body;
    const result = await query(
      'INSERT INTO purchase_orders (vendor_id, items, total_amount, order_date, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [vendor_id, JSON.stringify(items), total_amount, order_date, 'pending']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Create purchase order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getPurchaseOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await query('SELECT * FROM purchase_orders ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    logger.error('Get purchase orders error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createStockTransfer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { from_store, to_store, item_id, quantity, reason } = req.body;
    const result = await query(
      'INSERT INTO stock_transfers (from_store, to_store, item_id, quantity, reason, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [from_store, to_store, item_id, quantity, reason, 'pending']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Create stock transfer error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getStockTransfers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await query('SELECT * FROM stock_transfers ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    logger.error('Get stock transfers error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

