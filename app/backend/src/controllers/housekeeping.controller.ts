import { Response } from 'express';
import { query } from '../config/database';
import { logger } from '../utils/logger';
import { AuthRequest } from '../middleware/auth.middleware';

export const updateRoomStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { roomId } = req.params;
    const { status } = req.body;
    const result = await query(
      'UPDATE rooms SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status, roomId]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Update room status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getRoomStatuses = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await query('SELECT id, room_number, status, last_cleaned_at FROM rooms ORDER BY room_number');
    res.json(result.rows);
  } catch (error) {
    logger.error('Get room statuses error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const assignTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { room_id, assigned_to, task_type, description, priority } = req.body;
    const result = await query(
      'INSERT INTO housekeeping_tasks (room_id, assigned_to, task_type, description, priority, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [room_id, assigned_to, task_type, description, priority, 'pending']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Assign task error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, assigned_to } = req.query;
    let queryText = 'SELECT * FROM housekeeping_tasks WHERE 1=1';
    const params: any[] = [];
    let paramCount = 1;

    if (status) {
      queryText += ` AND status = $${paramCount}`;
      params.push(status);
      paramCount++;
    }

    if (assigned_to) {
      queryText += ` AND assigned_to = $${paramCount}`;
      params.push(assigned_to);
    }

    queryText += ' ORDER BY created_at DESC';
    const result = await query(queryText, params);
    res.json(result.rows);
  } catch (error) {
    logger.error('Get tasks error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const completeTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { taskId } = req.params;
    const result = await query(
      'UPDATE housekeeping_tasks SET status = $1, completed_at = NOW() WHERE id = $2 RETURNING *',
      ['completed', taskId]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Complete task error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createInspection = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { room_id, inspected_by, inspection_date, status, notes } = req.body;
    const result = await query(
      'INSERT INTO room_inspections (room_id, inspected_by, inspection_date, status, notes) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [room_id, inspected_by, inspection_date, status, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Create inspection error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getInspections = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await query('SELECT * FROM room_inspections ORDER BY inspection_date DESC');
    res.json(result.rows);
  } catch (error) {
    logger.error('Get inspections error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const logLostFound = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { room_id, item_description, found_by, found_date, status } = req.body;
    const result = await query(
      'INSERT INTO lost_found_items (room_id, item_description, found_by, found_date, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [room_id, item_description, found_by, found_date, status || 'found']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Log lost found error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getLostFoundItems = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status } = req.query;
    let queryText = 'SELECT * FROM lost_found_items';
    const params: any[] = [];

    if (status) {
      queryText += ' WHERE status = $1';
      params.push(status);
    }

    queryText += ' ORDER BY found_date DESC';
    const result = await query(queryText, params);
    res.json(result.rows);
  } catch (error) {
    logger.error('Get lost found items error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

