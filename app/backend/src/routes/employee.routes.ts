import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware';
import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  markAttendance,
  getAttendance,
  createLeaveRequest,
  getLeaveRequests,
  approveLeaveRequest,
} from '../controllers/employee.controller';

const router = Router();

router.post('/', authenticate, authorize('admin', 'hr'), createEmployee);
router.get('/', authenticate, getEmployees);
router.get('/:id', authenticate, getEmployeeById);
router.put('/:id', authenticate, authorize('admin', 'hr'), updateEmployee);
router.delete('/:id', authenticate, authorize('admin'), deleteEmployee);
router.post('/:id/attendance', authenticate, markAttendance);
router.get('/:id/attendance', authenticate, getAttendance);
router.post('/:id/leave', authenticate, createLeaveRequest);
router.get('/:id/leave', authenticate, getLeaveRequests);
router.put('/leave/:leaveId/approve', authenticate, authorize('admin', 'hr', 'manager'), approveLeaveRequest);

export default router;

