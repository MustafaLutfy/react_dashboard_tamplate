import type { Notification, ApiResponse } from '../../core/types';
import { mockNotifications } from '../../data/mock';
import { sleep } from '../../core/utils';

class NotificationsService {
  async getNotifications(): Promise<ApiResponse<Notification[]>> {
    await sleep(400);

    return {
      success: true,
      data: mockNotifications,
    };
  }

  async getUnreadCount(): Promise<ApiResponse<number>> {
    await sleep(200);

    const unreadCount = mockNotifications.filter(n => !n.read).length;

    return {
      success: true,
      data: unreadCount,
    };
  }

  async markAsRead(id: string): Promise<ApiResponse<void>> {
    await sleep(300);

    const notification = mockNotifications.find(n => n.id === id);

    if (!notification) {
      return {
        success: false,
        data: undefined,
        message: 'Notification not found',
      };
    }

    notification.read = true;

    return {
      success: true,
      data: undefined,
      message: 'Notification marked as read',
    };
  }

  async markAllAsRead(): Promise<ApiResponse<void>> {
    await sleep(500);

    mockNotifications.forEach(n => n.read = true);

    return {
      success: true,
      data: undefined,
      message: 'All notifications marked as read',
    };
  }

  async deleteNotification(id: string): Promise<ApiResponse<void>> {
    await sleep(300);

    const notification = mockNotifications.find(n => n.id === id);

    if (!notification) {
      return {
        success: false,
        data: undefined,
        message: 'Notification not found',
      };
    }

    return {
      success: true,
      data: undefined,
      message: 'Notification deleted',
    };
  }

  async clearAll(): Promise<ApiResponse<void>> {
    await sleep(500);

    return {
      success: true,
      data: undefined,
      message: 'All notifications cleared',
    };
  }
}

export const notificationsService = new NotificationsService();
