import { Router } from 'express';
import { getUsers, updateUserRole } from '../controllers/userController';
import { authenticate, authorizeRoles } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', authenticate, authorizeRoles('OWNER', 'ADMIN'), getUsers);
router.patch('/:id/role', authenticate, authorizeRoles('OWNER', 'ADMIN'), updateUserRole);

export default router;
