import { Router } from 'express';
import { getProducts, getProductBySlug, createProduct, deleteProduct } from '../controllers/productController';
import { authenticate, authorizeRoles } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', getProducts);
router.get('/:slug', getProductBySlug);
router.post('/', authenticate, authorizeRoles('OWNER', 'ADMIN', 'STAFF'), createProduct);
router.delete('/:id', authenticate, authorizeRoles('OWNER', 'ADMIN', 'STAFF'), deleteProduct);

export default router;
