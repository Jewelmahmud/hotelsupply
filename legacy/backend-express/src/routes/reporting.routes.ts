import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware';
import {
  getOccupancyReport,
  getRevenueReport,
  getStockConsumptionReport,
  getStaffProductivityReport,
  getAuditLogs,
} from '../controllers/reporting.controller';

const router = Router();

router.get('/occupancy', authenticate, authorize('admin', 'manager'), getOccupancyReport);
router.get('/revenue', authenticate, authorize('admin', 'manager'), getRevenueReport);
router.get('/stock-consumption', authenticate, authorize('admin', 'manager', 'store_manager'), getStockConsumptionReport);
router.get('/staff-productivity', authenticate, authorize('admin', 'manager', 'hr'), getStaffProductivityReport);
router.get('/audit-logs', authenticate, authorize('admin'), getAuditLogs);

export default router;

