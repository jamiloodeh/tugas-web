import { Router } from 'express';
import { getProducts, getProductBySlug, createProduct, deleteProduct } from '../controllers/productController';
import { authenticate } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/role.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createProductSchema } from '../validators/product.validator';

const router = Router();

router.get('/', getProducts);
router.get('/:slug', getProductBySlug);
router.post('/', authenticate, authorizeRoles('OWNER', 'ADMIN', 'STAFF'), validate(createProductSchema), createProduct);
router.delete('/:id', authenticate, authorizeRoles('OWNER', 'ADMIN', 'STAFF'), deleteProduct);

export default router;
