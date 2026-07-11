import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { logger } from '../config/logger';

export const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    logger.error({ error }, 'Get users error');
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const updateUserRole = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    const user = await prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, name: true, role: true }
    });

    res.status(200).json({ success: true, data: user, message: 'User role updated' });
  } catch (error) {
    logger.error({ error }, 'Update user role error');
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
