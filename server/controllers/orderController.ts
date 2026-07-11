import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { AuthRequest } from '../interfaces/auth.interface';
import { logger } from '../config/logger';

export const getOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const role = req.user?.role;
    const userId = req.user?.id;

    // Customers only see their own orders. Staff/Admin see all.
    const whereClause = role === 'CUSTOMER' ? { userId } : {};

    const orders = await prisma.order.findMany({
      where: whereClause,
      include: {
        user: { select: { name: true, email: true } },
        items: { include: { product: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    logger.error({ error }, 'Get orders error');
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const updateOrderStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await prisma.order.update({
      where: { id },
      data: { status }
    });

    res.status(200).json({ success: true, data: order, message: 'Order status updated' });
  } catch (error) {
    logger.error({ error }, 'Update order status error');
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const createOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { items, totalAmount, paymentMethod, orderType } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const order = await prisma.order.create({
      data: {
        userId,
        totalAmount,
        paymentMethod,
        orderType: orderType || 'ONLINE',
        status: orderType === 'POS' ? 'COMPLETED' : 'PENDING',
        paymentStatus: orderType === 'POS' ? 'PAID' : 'UNPAID',
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        }
      },
      include: {
        items: true
      }
    });

    // Reduce stock
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } }
      });
    }

    res.status(201).json({ success: true, data: order, message: 'Order created successfully' });
  } catch (error) {
    logger.error({ error }, 'Create order error');
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

