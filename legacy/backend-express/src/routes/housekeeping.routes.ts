import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware';
import {
  updateRoomStatus,
  getRoomStatuses,
  assignTask,
  getTasks,
  completeTask,
  createInspection,
  getInspections,
  logLostFound,
  getLostFoundItems,
} from '../controllers/housekeeping.controller';

const router = Router();

router.put('/rooms/:roomId/status', authenticate, authorize('admin', 'manager', 'housekeeping'), updateRoomStatus);
router.get('/rooms/statuses', authenticate, getRoomStatuses);
router.post('/tasks', authenticate, authorize('admin', 'manager', 'housekeeping'), assignTask);
router.get('/tasks', authenticate, getTasks);
router.put('/tasks/:taskId/complete', authenticate, authorize('admin', 'manager', 'housekeeping'), completeTask);
router.post('/inspections', authenticate, authorize('admin', 'manager'), createInspection);
router.get('/inspections', authenticate, getInspections);
router.post('/lost-found', authenticate, logLostFound);
router.get('/lost-found', authenticate, getLostFoundItems);

export default router;

