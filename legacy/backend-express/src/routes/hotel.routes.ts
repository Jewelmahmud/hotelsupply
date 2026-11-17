import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware';
import {
  createHotel,
  getHotels,
  getHotelById,
  updateHotel,
  deleteHotel,
  createRoomType,
  getRoomTypes,
  updateRoomType,
  deleteRoomType,
} from '../controllers/hotel.controller';

const router = Router();

// Hotel routes
router.post('/', authenticate, authorize('admin', 'manager'), createHotel);
router.get('/', authenticate, getHotels);
router.get('/:id', authenticate, getHotelById);
router.put('/:id', authenticate, authorize('admin', 'manager'), updateHotel);
router.delete('/:id', authenticate, authorize('admin'), deleteHotel);

// Room type routes
router.post('/:hotelId/room-types', authenticate, authorize('admin', 'manager'), createRoomType);
router.get('/:hotelId/room-types', authenticate, getRoomTypes);
router.put('/:hotelId/room-types/:roomTypeId', authenticate, authorize('admin', 'manager'), updateRoomType);
router.delete('/:hotelId/room-types/:roomTypeId', authenticate, authorize('admin', 'manager'), deleteRoomType);

export default router;

