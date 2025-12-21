import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware';
import {
  createReservation,
  getReservations,
  getReservationById,
  checkIn,
  checkOut,
  getAvailableRooms,
} from '../controllers/checkInOut.controller';

const router = Router();

router.post('/reservations', authenticate, authorize('admin', 'manager', 'front_desk'), createReservation);
router.get('/reservations', authenticate, getReservations);
router.get('/reservations/:id', authenticate, getReservationById);
router.post('/check-in/:reservationId', authenticate, authorize('admin', 'manager', 'front_desk'), checkIn);
router.post('/check-out/:reservationId', authenticate, authorize('admin', 'manager', 'front_desk'), checkOut);
router.get('/available-rooms', authenticate, getAvailableRooms);

export default router;

