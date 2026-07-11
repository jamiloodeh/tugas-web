import { Router } from 'express';
import { getCategories, createCategory } from '../controllers/categoryController';
import { authenticate, authorizeRoles } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', getCategories);
router.post('/', authenticate, authorizeRoles('OWNER', 'ADMIN', 'STAFF'), createCategory);

export default router;
