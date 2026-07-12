import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { sendOK } from '../utils/response.util';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const promos = await prisma.promo.findMany({ where: { isActive: true }, orderBy: { createdAt: 'desc' } });
    sendOK(res, 'Promos retrieved successfully', promos);
  } catch (error) {
    next(error);
  }
});

export default router;
