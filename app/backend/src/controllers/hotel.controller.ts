import { Response } from 'express';
import { query } from '../config/database';
import { logger } from '../utils/logger';
import { AuthRequest } from '../middleware/auth.middleware';

export const createHotel = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, address, city, country, phone, email } = req.body;
    const result = await query(
      'INSERT INTO hotels (name, address, city, country, phone, email) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, address, city, country, phone, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Create hotel error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getHotels = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await query('SELECT * FROM hotels ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    logger.error('Get hotels error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getHotelById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await query('SELECT * FROM hotels WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Hotel not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Get hotel error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateHotel = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, address, city, country, phone, email } = req.body;
    const result = await query(
      'UPDATE hotels SET name = $1, address = $2, city = $3, country = $4, phone = $5, email = $6, updated_at = NOW() WHERE id = $7 RETURNING *',
      [name, address, city, country, phone, email, id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Hotel not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Update hotel error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteHotel = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await query('DELETE FROM hotels WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Hotel not found' });
      return;
    }
    res.json({ message: 'Hotel deleted successfully' });
  } catch (error) {
    logger.error('Delete hotel error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createRoomType = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { hotelId } = req.params;
    const { name, description, base_price, max_occupancy, amenities } = req.body;
    const result = await query(
      'INSERT INTO room_types (hotel_id, name, description, base_price, max_occupancy, amenities) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [hotelId, name, description, base_price, max_occupancy, JSON.stringify(amenities || [])]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Create room type error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getRoomTypes = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { hotelId } = req.params;
    const result = await query('SELECT * FROM room_types WHERE hotel_id = $1 ORDER BY name', [hotelId]);
    res.json(result.rows);
  } catch (error) {
    logger.error('Get room types error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateRoomType = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { hotelId, roomTypeId } = req.params;
    const { name, description, base_price, max_occupancy, amenities } = req.body;
    const result = await query(
      'UPDATE room_types SET name = $1, description = $2, base_price = $3, max_occupancy = $4, amenities = $5, updated_at = NOW() WHERE id = $6 AND hotel_id = $7 RETURNING *',
      [name, description, base_price, max_occupancy, JSON.stringify(amenities || []), roomTypeId, hotelId]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Room type not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Update room type error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteRoomType = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { hotelId, roomTypeId } = req.params;
    const result = await query('DELETE FROM room_types WHERE id = $1 AND hotel_id = $2 RETURNING *', [roomTypeId, hotelId]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Room type not found' });
      return;
    }
    res.json({ message: 'Room type deleted successfully' });
  } catch (error) {
    logger.error('Delete room type error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

