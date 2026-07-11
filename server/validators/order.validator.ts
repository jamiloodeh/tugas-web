import { z } from 'zod';

export const updateOrderStatusSchema = z.object({
  status: z.enum([
    'PENDING',
    'WAITING_PAYMENT',
    'PAID',
    'PROCESSING',
    'PACKING',
    'SHIPPED',
    'DELIVERED',
    'COMPLETED',
    'CANCELLED',
    'REFUND'
  ], {
    message: 'Status must be one of: PENDING, WAITING_PAYMENT, PAID, PROCESSING, PACKING, SHIPPED, DELIVERED, COMPLETED, CANCELLED, REFUND',
  }),
  note: z.string().trim().optional(),
});

export const cancelOrderSchema = z.object({
  note: z.string().trim().optional(),
});
