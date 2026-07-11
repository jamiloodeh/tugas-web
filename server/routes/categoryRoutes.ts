import { Router } from 'express';
import { getCategories, createCategory } from '../controllers/categoryController';
import { authenticate } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/role.middleware';

const router = Router();

router.get('/', getCategories);
router.post('/', authenticate, authorizeRoles('OWNER', 'ADMIN', 'STAFF'), createCategory);

export default router;
