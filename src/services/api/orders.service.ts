import type { OrderListItem, OrderDetail, CreateOrderRequest, UpdateOrderRequest, OrderFilters, OrderActionRequest, PaginatedResponse, ApiResponse, Comment } from '../../core/types';
import { mockOrders, getOrderListItems } from '../../data/mock';
import { sleep, generateId } from '../../core/utils';

class OrdersService {
  async getOrders(page: number = 1, pageSize: number = 10, filters?: OrderFilters): Promise<ApiResponse<PaginatedResponse<OrderListItem>>> {
    await sleep(600);

    let filtered = [...getOrderListItems()];

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(o =>
        o.orderNumber.toLowerCase().includes(search) ||
        o.customerName.toLowerCase().includes(search) ||
        o.customerEmail.toLowerCase().includes(search)
      );
    }

    if (filters?.status) {
      filtered = filtered.filter(o => o.status === filters.status);
    }

    if (filters?.assignedTo) {
      filtered = filtered.filter(o => o.assignedTo === filters.assignedTo);
    }

    if (filters?.dateFrom) {
      filtered = filtered.filter(o => new Date(o.createdAt) >= filters.dateFrom!);
    }

    if (filters?.dateTo) {
      filtered = filtered.filter(o => new Date(o.createdAt) <= filters.dateTo!);
    }

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);

    return {
      success: true,
      data: {
        data,
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  }

  async getOrder(id: string): Promise<ApiResponse<OrderDetail>> {
    await sleep(400);

    const order = mockOrders.find(o => o.id === id);

    if (!order) {
      return {
        success: false,
        data: {} as OrderDetail,
        message: 'Order not found',
      };
    }

    return {
      success: true,
      data: order,
    };
  }

  async createOrder(request: CreateOrderRequest): Promise<ApiResponse<OrderDetail>> {
    await sleep(800);

    const orderNumber = `ORD-${new Date().getFullYear()}-${String(mockOrders.length + 1).padStart(3, '0')}`;

    const newOrder: OrderDetail = {
      id: generateId(),
      orderNumber,
      customerName: request.customerName,
      customerEmail: request.customerEmail,
      status: 'draft',
      totalAmount: request.items.reduce((sum, item) => sum + item.totalPrice, 0),
      currency: 'USD',
      createdAt: new Date(),
      updatedAt: new Date(),
      items: request.items.map(item => ({ ...item, id: generateId() })),
      shippingAddress: request.shippingAddress,
      billingAddress: request.billingAddress,
      notes: request.notes,
      statusHistory: [
        {
          status: 'draft',
          changedBy: '1',
          changedByName: 'System',
          changedAt: new Date(),
        },
      ],
      comments: [],
      attachments: [],
    };

    // Add to mock orders array
    mockOrders.push(newOrder);

    return {
      success: true,
      data: newOrder,
      message: 'Order created successfully',
    };
  }

  async updateOrder(id: string, request: UpdateOrderRequest): Promise<ApiResponse<OrderDetail>> {
    await sleep(800);

    const order = mockOrders.find(o => o.id === id);

    if (!order) {
      return {
        success: false,
        data: {} as OrderDetail,
        message: 'Order not found',
      };
    }

    // Update the order in place
    Object.assign(order, request);
    order.updatedAt = new Date();

    return {
      success: true,
      data: order,
      message: 'Order updated successfully',
    };
  }

  async approveOrder(id: string, request: OrderActionRequest): Promise<ApiResponse<OrderDetail>> {
    await sleep(800);

    const order = mockOrders.find(o => o.id === id);

    if (!order) {
      return {
        success: false,
        data: {} as OrderDetail,
        message: 'Order not found',
      };
    }

    // Update the order in place
    order.status = 'approved';
    order.approvedBy = 'Current User';
    order.approvedAt = new Date();
    order.updatedAt = new Date();
    order.statusHistory.push({
      status: 'approved',
      changedBy: '1',
      changedByName: 'Current User',
      changedAt: new Date(),
      comment: request.comment,
    });

    return {
      success: true,
      data: order,
      message: 'Order approved successfully',
    };
  }

  async rejectOrder(id: string, request: OrderActionRequest): Promise<ApiResponse<OrderDetail>> {
    await sleep(800);

    const order = mockOrders.find(o => o.id === id);

    if (!order) {
      return {
        success: false,
        data: {} as OrderDetail,
        message: 'Order not found',
      };
    }

    // Update the order in place
    order.status = 'rejected';
    order.rejectedBy = 'Current User';
    order.rejectedAt = new Date();
    order.rejectionReason = request.reason;
    order.updatedAt = new Date();
    order.statusHistory.push({
      status: 'rejected',
      changedBy: '1',
      changedByName: 'Current User',
      changedAt: new Date(),
      comment: request.reason,
    });

    return {
      success: true,
      data: order,
      message: 'Order rejected',
    };
  }

  async addComment(id: string, content: string): Promise<ApiResponse<Comment>> {
    await sleep(500);

    const order = mockOrders.find(o => o.id === id);

    if (!order) {
      return {
        success: false,
        data: {} as Comment,
        message: 'Order not found',
      };
    }

    const comment: Comment = {
      id: generateId(),
      userId: '1',
      userName: 'Current User',
      userAvatar: 'https://i.pravatar.cc/150?img=1',
      content,
      createdAt: new Date(),
    };

    // Add comment to the order
    order.comments = order.comments || [];
    order.comments.push(comment);

    return {
      success: true,
      data: comment,
      message: 'Comment added successfully',
    };
  }
}

export const ordersService = new OrdersService();
