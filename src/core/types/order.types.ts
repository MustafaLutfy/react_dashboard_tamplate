import type { Comment, Attachment } from './common.types';

export type OrderStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'in_progress' | 'completed' | 'cancelled';

export interface OrderListItem {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  totalAmount: number;
  currency: string;
  createdAt: Date;
  updatedAt: Date;
  assignedTo?: string;
}

export interface OrderStatusHistory {
  status: OrderStatus;
  changedBy: string;
  changedByName: string;
  changedAt: Date;
  comment?: string;
}

export interface OrderItem {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface OrderDetail extends OrderListItem {
  items: OrderItem[];
  statusHistory: OrderStatusHistory[];
  comments: Comment[];
  attachments: Attachment[];
  shippingAddress?: string;
  billingAddress?: string;
  notes?: string;
  approvedBy?: string;
  approvedAt?: Date;
  rejectedBy?: string;
  rejectedAt?: Date;
  rejectionReason?: string;
}

export interface CreateOrderRequest {
  customerName: string;
  customerEmail: string;
  items: Omit<OrderItem, 'id'>[];
  shippingAddress?: string;
  billingAddress?: string;
  notes?: string;
}

export interface UpdateOrderRequest {
  status?: OrderStatus;
  items?: Omit<OrderItem, 'id'>[];
  shippingAddress?: string;
  billingAddress?: string;
  notes?: string;
  assignedTo?: string;
}

export interface OrderFilters {
  search?: string;
  status?: OrderStatus;
  dateFrom?: Date;
  dateTo?: Date;
  assignedTo?: string;
  minAmount?: number;
  maxAmount?: number;
}

export interface OrderActionRequest {
  comment?: string;
  reason?: string;
}
