import { Router } from 'express';
import { getOrders, updateOrderStatus, createOrder } from '../controllers/orderController';
import { authenticate } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/role.middleware';

const router = Router();

// Everyone can view their orders (handled by controller logic)
router.get('/', authenticate, getOrders);

// Create an order (POS or Online)
router.post('/', authenticate, createOrder);

// Only staff/admin/owner can update order status
router.patch('/:id/status', authenticate, authorizeRoles('OWNER', 'ADMIN', 'STAFF'), updateOrderStatus);

export default router;
