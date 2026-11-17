import { Response } from 'express';
import { query } from '../config/database';
import { logger } from '../utils/logger';
import { AuthRequest } from '../middleware/auth.middleware';

export const createEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, email, phone, role, department, hire_date, salary } = req.body;
    const result = await query(
      'INSERT INTO employees (name, email, phone, role, department, hire_date, salary) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [name, email, phone, role, department, hire_date, salary]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Create employee error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getEmployees = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await query('SELECT * FROM employees ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    logger.error('Get employees error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getEmployeeById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await query('SELECT * FROM employees WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Employee not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Get employee error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, email, phone, role, department, salary } = req.body;
    const result = await query(
      'UPDATE employees SET name = $1, email = $2, phone = $3, role = $4, department = $5, salary = $6, updated_at = NOW() WHERE id = $7 RETURNING *',
      [name, email, phone, role, department, salary, id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Employee not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Update employee error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await query('DELETE FROM employees WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Employee not found' });
      return;
    }
    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    logger.error('Delete employee error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const markAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { date, check_in_time, check_out_time, status } = req.body;
    const result = await query(
      'INSERT INTO attendance (employee_id, date, check_in_time, check_out_time, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [id, date, check_in_time, check_out_time, status]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Mark attendance error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { start_date, end_date } = req.query;
    let queryText = 'SELECT * FROM attendance WHERE employee_id = $1';
    const params: any[] = [id];

    if (start_date && end_date) {
      queryText += ' AND date BETWEEN $2 AND $3';
      params.push(start_date, end_date);
    }

    queryText += ' ORDER BY date DESC';
    const result = await query(queryText, params);
    res.json(result.rows);
  } catch (error) {
    logger.error('Get attendance error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createLeaveRequest = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { leave_type, start_date, end_date, reason } = req.body;
    const result = await query(
      'INSERT INTO leave_requests (employee_id, leave_type, start_date, end_date, reason, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [id, leave_type, start_date, end_date, reason, 'pending']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Create leave request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getLeaveRequests = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await query('SELECT * FROM leave_requests WHERE employee_id = $1 ORDER BY created_at DESC', [id]);
    res.json(result.rows);
  } catch (error) {
    logger.error('Get leave requests error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const approveLeaveRequest = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { leaveId } = req.params;
    const { status } = req.body;
    const result = await query(
      'UPDATE leave_requests SET status = $1, approved_by = $2, approved_at = NOW() WHERE id = $3 RETURNING *',
      [status, req.user?.id, leaveId]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Leave request not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Approve leave request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

