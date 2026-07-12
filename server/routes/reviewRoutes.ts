import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { sendOK } from '../utils/response.util';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const reviews = await prisma.review.findMany({ 
      include: { user: { select: { name: true, avatar: true } } },
      orderBy: { createdAt: 'desc' },
      take: 3
    });
    sendOK(res, 'Reviews retrieved successfully', reviews);
  } catch (error) {
    next(error);
  }
});

export default router;
