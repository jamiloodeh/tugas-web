import { Router } from 'express';
import { getUsers, updateUserRole } from '../controllers/userController';
import { authenticate } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/role.middleware';

const router = Router();

router.get('/', authenticate, authorizeRoles('OWNER', 'ADMIN'), getUsers);
router.patch('/:id/role', authenticate, authorizeRoles('OWNER', 'ADMIN'), updateUserRole);

export default router;
