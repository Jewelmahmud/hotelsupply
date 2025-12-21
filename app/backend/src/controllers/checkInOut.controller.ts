import { Response } from 'express';
import { query } from '../config/database';
import { logger } from '../utils/logger';
import { AuthRequest } from '../middleware/auth.middleware';

export const createReservation = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { guest_name, guest_email, guest_phone, check_in_date, check_out_date, room_id, room_type_id, total_amount } = req.body;
    const result = await query(
      'INSERT INTO reservations (guest_name, guest_email, guest_phone, check_in_date, check_out_date, room_id, room_type_id, total_amount, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
      [guest_name, guest_email, guest_phone, check_in_date, check_out_date, room_id, room_type_id, total_amount, 'confirmed']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Create reservation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getReservations = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await query('SELECT * FROM reservations ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    logger.error('Get reservations error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getReservationById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await query('SELECT * FROM reservations WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Reservation not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Get reservation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const checkIn = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { reservationId } = req.params;
    const result = await query(
      'UPDATE reservations SET status = $1, checked_in_at = NOW() WHERE id = $2 RETURNING *',
      ['checked_in', reservationId]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Reservation not found' });
      return;
    }
    // Update room status
    await query('UPDATE rooms SET status = $1 WHERE id = $2', ['occupied', result.rows[0].room_id]);
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Check-in error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const checkOut = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { reservationId } = req.params;
    const result = await query(
      'UPDATE reservations SET status = $1, checked_out_at = NOW() WHERE id = $2 RETURNING *',
      ['checked_out', reservationId]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Reservation not found' });
      return;
    }
    // Update room status
    await query('UPDATE rooms SET status = $1 WHERE id = $2', ['dirty', result.rows[0].room_id]);
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Check-out error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAvailableRooms = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { check_in_date, check_out_date, room_type_id } = req.query;
    let queryText = 'SELECT * FROM rooms WHERE status = $1';
    const params: any[] = ['available'];
    
    if (room_type_id) {
      queryText += ' AND room_type_id = $2';
      params.push(room_type_id);
    }
    
    const result = await query(queryText, params);
    res.json(result.rows);
  } catch (error) {
    logger.error('Get available rooms error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

