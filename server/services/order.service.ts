import { orderRepository } from '../repositories/order.repository';
import { AppError } from '../utils/error.util';

export class OrderService {
  async getOrders(
    userId: string,
    role: string,
    query: {
      page?: string | number;
      limit?: string | number;
      status?: string;
      search?: string;
      startDate?: string;
      endDate?: string;
      customerFilter?: string;
    }
  ) {
    const page = Math.max(1, parseInt(query.page?.toString() || '1', 10));
    const limit = Math.max(1, parseInt(query.limit?.toString() || '10', 10));
    const skip = (page - 1) * limit;

    const { orders, total } = await orderRepository.findOrders({
      userId,
      role,
      status: query.status,
      search: query.search,
      startDate: query.startDate,
      endDate: query.endDate,
      customerFilter: query.customerFilter,
      skip,
      take: limit,
    });

    const totalPages = Math.ceil(total / limit);

    return {
      orders,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      }
    };
  }

  async getOrderById(id: string, userId: string, role: string) {
    const order = await orderRepository.findOrderById(id);
    if (!order) {
      throw new AppError('Order not found', 404);
    }

    // Role-based Access Control: Customers can only see their own orders.
    if (role === 'CUSTOMER' && order.userId !== userId) {
      throw new AppError('You do not have permission to view this order', 403);
    }

    return order;
  }

  async updateOrderStatus(id: string, status: string, note?: string) {
    // Validating target status is done in Zod middleware, but let's do a double-check here
    const validStatuses = [
      'PENDING', 'WAITING_PAYMENT', 'PAID', 'PROCESSING',
      'PACKING', 'SHIPPED', 'DELIVERED', 'COMPLETED',
      'CANCELLED', 'REFUND'
    ];

    const targetStatus = status.toUpperCase();
    if (!validStatuses.includes(targetStatus)) {
      throw new AppError(`Invalid order status: ${status}`, 400);
    }

    return orderRepository.updateOrderStatus(id, targetStatus, note);
  }

  async cancelOrder(id: string, userId?: string, note?: string) {
    return orderRepository.cancelOrder(id, userId, note);
  }
}

export const orderService = new OrderService();
