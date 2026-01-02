import type { DashboardStats, ActivityLog, ChartDataPoint, TopProduct, RecentOrder, ApiResponse } from '../../core/types';
import { mockDashboardStats, mockActivityLogs, mockOrderTrendDaily, mockRevenueTrendDaily, mockTopProducts, mockRecentOrders } from '../../data/mock';
import { sleep } from '../../core/utils';

class DashboardService {
  async getStats(): Promise<ApiResponse<DashboardStats>> {
    await sleep(500);
    return {
      success: true,
      data: mockDashboardStats,
    };
  }

  async getActivityLogs(limit: number = 10): Promise<ApiResponse<ActivityLog[]>> {
    await sleep(400);
    return {
      success: true,
      data: mockActivityLogs.slice(0, limit),
    };
  }

  async getOrderTrend(period: 'daily' | 'weekly' | 'monthly' = 'daily'): Promise<ApiResponse<ChartDataPoint[]>> {
    await sleep(600);
    return {
      success: true,
      data: mockOrderTrendDaily,
    };
  }

  async getRevenueTrend(period: 'daily' | 'weekly' | 'monthly' = 'daily'): Promise<ApiResponse<ChartDataPoint[]>> {
    await sleep(600);
    return {
      success: true,
      data: mockRevenueTrendDaily,
    };
  }

  async getTopProducts(limit: number = 5): Promise<ApiResponse<TopProduct[]>> {
    await sleep(400);
    return {
      success: true,
      data: mockTopProducts.slice(0, limit),
    };
  }

  async getRecentOrders(limit: number = 5): Promise<ApiResponse<RecentOrder[]>> {
    await sleep(400);
    return {
      success: true,
      data: mockRecentOrders.slice(0, limit),
    };
  }
}

export const dashboardService = new DashboardService();
