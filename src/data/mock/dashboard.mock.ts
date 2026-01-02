import type { DashboardStats, ActivityLog, ChartDataPoint, StatCard, TopProduct, RecentOrder } from '../../core/types';

export const mockDashboardStats: DashboardStats = {
  totalUsers: 156,
  activeUsers: 142,
  totalOrders: 487,
  pendingOrders: 23,
  totalRevenue: 219646700,
  revenueChange: 12.5,
  ordersToday: 8,
  newUsersToday: 3,
};

export const mockStatCards: StatCard[] = [
  {
    id: '1',
    title: 'Total Users',
    value: '156',
    change: 12,
    changeType: 'increase',
    icon: 'users',
    color: '#1890ff',
  },
  {
    id: '2',
    title: 'Total Orders',
    value: '487',
    change: 8,
    changeType: 'increase',
    icon: 'shopping-cart',
    color: '#52c41a',
  },
  {
    id: '3',
    title: 'Pending Orders',
    value: '23',
    change: 3,
    changeType: 'decrease',
    icon: 'clock',
    color: '#faad14',
  },
  {
    id: '4',
    title: 'Revenue',
    value: '219,646,700 IQD',
    change: 12.5,
    changeType: 'increase',
    icon: 'dollar-sign',
    color: '#13c2c2',
  },
];

export const mockOrderTrendDaily: ChartDataPoint[] = [
  { date: '2024-12-18', value: 12, label: 'Dec 18' },
  { date: '2024-12-19', value: 15, label: 'Dec 19' },
  { date: '2024-12-20', value: 18, label: 'Dec 20' },
  { date: '2024-12-21', value: 14, label: 'Dec 21' },
  { date: '2024-12-22', value: 20, label: 'Dec 22' },
  { date: '2024-12-23', value: 16, label: 'Dec 23' },
  { date: '2024-12-24', value: 8, label: 'Dec 24' },
];

export const mockRevenueTrendDaily: ChartDataPoint[] = [
  { date: '2024-12-18', value: 6300000, label: 'Dec 18' },
  { date: '2024-12-19', value: 7280000, label: 'Dec 19' },
  { date: '2024-12-20', value: 8540000, label: 'Dec 20' },
  { date: '2024-12-21', value: 6720000, label: 'Dec 21' },
  { date: '2024-12-22', value: 10080000, label: 'Dec 22' },
  { date: '2024-12-23', value: 8260000, label: 'Dec 23' },
  { date: '2024-12-24', value: 4340000, label: 'Dec 24' },
];

export const mockActivityLogs: ActivityLog[] = [
  {
    id: '1',
    userId: '3',
    userName: 'Omar Khalid',
    userAvatar: 'https://i.pravatar.cc/150?img=12',
    action: 'Approved Order',
    description: 'Approved order #ORD-2024-002',
    timestamp: new Date('2024-12-24T10:30:00'),
    module: 'Orders',
  },
  {
    id: '2',
    userId: '4',
    userName: 'Layla Ahmed',
    userAvatar: 'https://i.pravatar.cc/150?img=20',
    action: 'Published Post',
    description: 'Published new blog post "Year in Review 2024"',
    timestamp: new Date('2024-12-24T09:15:00'),
    module: 'Content',
  },
  {
    id: '3',
    userId: '1',
    userName: 'Mustafa Lutfy',
    userAvatar: 'https://i.pravatar.cc/150?img=1',
    action: 'Created User',
    description: 'Added new user James Davis',
    timestamp: new Date('2024-12-24T08:45:00'),
    module: 'Users',
  },
  {
    id: '4',
    userId: '2',
    userName: 'Fatima Al-Zahra',
    userAvatar: 'https://i.pravatar.cc/150?img=5',
    action: 'Updated Settings',
    description: 'Changed system timezone to UTC',
    timestamp: new Date('2024-12-23T16:20:00'),
    module: 'Settings',
  },
  {
    id: '5',
    userId: '3',
    userName: 'Omar Khalid',
    userAvatar: 'https://i.pravatar.cc/150?img=12',
    action: 'Rejected Order',
    description: 'Rejected order #ORD-2024-005 - Missing documentation',
    timestamp: new Date('2024-12-23T14:10:00'),
    module: 'Orders',
  },
];

export const mockTopProducts: TopProduct[] = [
  { id: '1', name: 'Premium Widget', orders: 145, revenue: 20293770 },
  { id: '2', name: 'Enterprise Package', orders: 89, revenue: 74747540 },
  { id: '3', name: 'Standard Widget', orders: 167, revenue: 11687662 },
  { id: '4', name: 'Deluxe Product', orders: 56, revenue: 23519216 },
  { id: '5', name: 'Pro Service', orders: 123, revenue: 25828278 },
];

export const mockRecentOrders: RecentOrder[] = [
  {
    id: '1',
    orderNumber: 'ORD-2024-001',
    customerName: 'Ahmed Salem',
    amount: 629902,
    status: 'pending',
    createdAt: new Date('2024-12-24T11:30:00'),
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-002',
    customerName: 'Youssef Karim',
    amount: 419986,
    status: 'approved',
    createdAt: new Date('2024-12-23T15:20:00'),
  },
  {
    id: '3',
    orderNumber: 'ORD-2024-003',
    customerName: 'Noor Mansour',
    amount: 545944,
    status: 'in_progress',
    createdAt: new Date('2024-12-20T10:10:00'),
  },
  {
    id: '4',
    orderNumber: 'ORD-2024-004',
    customerName: 'Hassan Tariq',
    amount: 839986,
    status: 'completed',
    createdAt: new Date('2024-12-15T09:00:00'),
  },
  {
    id: '5',
    orderNumber: 'ORD-2024-005',
    customerName: 'Zainab Nasser',
    amount: 279986,
    status: 'rejected',
    createdAt: new Date('2024-12-18T13:45:00'),
  },
];
