import { Response } from 'express';
import { query } from '../config/database';
import { logger } from '../utils/logger';
import { AuthRequest } from '../middleware/auth.middleware';

export const getOccupancyReport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { start_date, end_date } = req.query;
    let queryText = `
      SELECT 
        DATE(check_in_date) as date,
        COUNT(*) as total_reservations,
        COUNT(CASE WHEN status = 'checked_in' THEN 1 END) as checked_in,
        COUNT(CASE WHEN status = 'checked_out' THEN 1 END) as checked_out
      FROM reservations
    `;
    const params: any[] = [];

    if (start_date && end_date) {
      queryText += ' WHERE check_in_date BETWEEN $1 AND $2';
      params.push(start_date, end_date);
    }

    queryText += ' GROUP BY DATE(check_in_date) ORDER BY date';
    const result = await query(queryText, params);
    res.json(result.rows);
  } catch (error) {
    logger.error('Get occupancy report error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getRevenueReport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { start_date, end_date } = req.query;
    let queryText = `
      SELECT 
        DATE(checked_out_at) as date,
        SUM(total_amount) as total_revenue,
        COUNT(*) as total_checkouts
      FROM reservations
      WHERE status = 'checked_out'
    `;
    const params: any[] = [];

    if (start_date && end_date) {
      queryText += ' AND checked_out_at BETWEEN $1 AND $2';
      params.push(start_date, end_date);
    }

    queryText += ' GROUP BY DATE(checked_out_at) ORDER BY date';
    const result = await query(queryText, params);
    res.json(result.rows);
  } catch (error) {
    logger.error('Get revenue report error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getStockConsumptionReport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { start_date, end_date } = req.query;
    let queryText = `
      SELECT 
        i.name,
        i.category,
        SUM(st.quantity) as total_consumed,
        i.unit
      FROM stock_transfers st
      JOIN inventory_items i ON st.item_id = i.id
      WHERE st.status = 'completed'
    `;
    const params: any[] = [];

    if (start_date && end_date) {
      queryText += ' AND st.created_at BETWEEN $1 AND $2';
      params.push(start_date, end_date);
    }

    queryText += ' GROUP BY i.id, i.name, i.category, i.unit ORDER BY total_consumed DESC';
    const result = await query(queryText, params);
    res.json(result.rows);
  } catch (error) {
    logger.error('Get stock consumption report error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getStaffProductivityReport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { start_date, end_date } = req.query;
    let queryText = `
      SELECT 
        e.id,
        e.name,
        e.department,
        COUNT(ht.id) as tasks_completed,
        AVG(EXTRACT(EPOCH FROM (ht.completed_at - ht.created_at))/3600) as avg_completion_hours
      FROM employees e
      LEFT JOIN housekeeping_tasks ht ON e.id = ht.assigned_to AND ht.status = 'completed'
    `;
    const params: any[] = [];

    if (start_date && end_date) {
      queryText += ' WHERE ht.created_at BETWEEN $1 AND $2';
      params.push(start_date, end_date);
    }

    queryText += ' GROUP BY e.id, e.name, e.department ORDER BY tasks_completed DESC';
    const result = await query(queryText, params);
    res.json(result.rows);
  } catch (error) {
    logger.error('Get staff productivity report error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAuditLogs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { start_date, end_date, user_id, action } = req.query;
    let queryText = 'SELECT * FROM audit_logs WHERE 1=1';
    const params: any[] = [];
    let paramCount = 1;

    if (start_date && end_date) {
      queryText += ` AND created_at BETWEEN $${paramCount} AND $${paramCount + 1}`;
      params.push(start_date, end_date);
      paramCount += 2;
    }

    if (user_id) {
      queryText += ` AND user_id = $${paramCount}`;
      params.push(user_id);
      paramCount++;
    }

    if (action) {
      queryText += ` AND action = $${paramCount}`;
      params.push(action);
    }

    queryText += ' ORDER BY created_at DESC LIMIT 1000';
    const result = await query(queryText, params);
    res.json(result.rows);
  } catch (error) {
    logger.error('Get audit logs error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

