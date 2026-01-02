import React, { useEffect, useState, useCallback } from 'react';
import { List, Card, Button, Space, Tag, message, Empty, Badge, theme } from 'antd';
import { BellOutlined, CheckOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { notificationsService } from '../services/api';
import type { Notification } from '../core/types';
import { getRelativeTime } from '../core/utils';
import { useTheme } from '../hooks/useTheme';

const getNotificationIcon = (type: string, token: any) => {
  const icons: Record<string, React.ReactNode> = {
    info: <BellOutlined style={{ color: token.colorInfo }} />,
    success: <CheckOutlined style={{ color: token.colorSuccess }} />,
    warning: <BellOutlined style={{ color: token.colorWarning }} />,
    error: <BellOutlined style={{ color: token.colorError }} />,
  };
  return icons[type] || <BellOutlined />;
};

const getNotificationColor = (type: string) => {
  const colors: Record<string, string> = {
    info: 'blue',
    success: 'green',
    warning: 'orange',
    error: 'red',
  };
  return colors[type] || 'default';
};

const Notifications: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { token } = theme.useToken();
  const { mode } = useTheme();
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    try {
      const response = await notificationsService.getNotifications();
      if (response.success) {
        setNotifications(response.data);
      }
    } catch (error) {
      message.error(t('notifications.failedToLoad'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const handleMarkAsRead = async (id: string) => {
    try {
      const response = await notificationsService.markAsRead(id);
      if (response.success) {
        message.success(t('notifications.markedAsRead'));
        loadNotifications();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(t('notifications.failedToMarkAsRead'));
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      const response = await notificationsService.markAllAsRead();
      if (response.success) {
        message.success(t('notifications.markedAllAsRead'));
        loadNotifications();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(t('notifications.failedToMarkAllAsRead'));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await notificationsService.deleteNotification(id);
      if (response.success) {
        message.success(t('notifications.notificationDeleted'));
        loadNotifications();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(t('notifications.failedToDelete'));
    }
  };

  const handleClearAll = async () => {
    try {
      const response = await notificationsService.clearAll();
      if (response.success) {
        message.success(t('notifications.notificationsCleared'));
        loadNotifications();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(t('notifications.failedToClear'));
    }
  };

  const filteredNotifications = filter === 'unread'
    ? notifications.filter(n => !n.read)
    : notifications;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2>
            {t('notifications.title')}
            {unreadCount > 0 && (
              <Badge
                count={unreadCount}
                style={{ marginLeft: 12 }}
              />
            )}
          </h2>
          <Space>
            <Button
              type={filter === 'all' ? 'primary' : 'default'}
              onClick={() => setFilter('all')}
            >
              {t('notifications.all')}
            </Button>
            <Button
              type={filter === 'unread' ? 'primary' : 'default'}
              onClick={() => setFilter('unread')}
            >
              {`${t('notifications.unread')} (${unreadCount})`}
            </Button>
            {unreadCount > 0 && (
              <Button
                icon={<CheckOutlined />}
                onClick={handleMarkAllAsRead}
              >
                {t('notifications.markAllAsRead')}
              </Button>
            )}
            {notifications.length > 0 && (
              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={handleClearAll}
              >
                {t('notifications.clearAll')}
              </Button>
            )}
          </Space>
        </div>

        <List
          loading={loading}
          dataSource={filteredNotifications}
          locale={{
            emptyText: (
              <Empty
                description={
                  filter === 'unread'
                    ? t('notifications.noUnreadNotifications')
                    : t('notifications.noNotifications')
                }
              />
            ),
          }}
          renderItem={(item: Notification) => (
            <List.Item
              style={{
                backgroundColor: item.read
                  ? 'transparent'
                  : mode === 'dark'
                    ? token.colorPrimaryBg
                    : token.colorPrimaryBg,
                padding: '16px',
                borderRadius: 8,
                marginBottom: 8,
                border: !item.read ? `1px solid ${token.colorPrimaryBorder}` : 'none',
              }}
              actions={[
                !item.read && (
                  <Button
                    type="link"
                    icon={<EyeOutlined />}
                    onClick={() => handleMarkAsRead(item.id)}
                  >
                    {t('notifications.markAsRead')}
                  </Button>
                ),
                item.actionUrl && (
                  <Button
                    type="link"
                    onClick={() => navigate(item.actionUrl!)}
                  >
                    {t('notifications.view')}
                  </Button>
                ),
                <Button
                  type="link"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleDelete(item.id)}
                >
                  {t('notifications.delete')}
                </Button>,
              ].filter(Boolean)}
            >
              <List.Item.Meta
                avatar={getNotificationIcon(item.type, token)}
                title={
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: item.read ? 'normal' : 'bold' }}>
                      {item.title}
                    </span>
                    <Tag color={getNotificationColor(item.type)}>
                      {t(`notifications.types.${item.type}`)}
                    </Tag>
                  </div>
                }
                description={
                  <div>
                    <div style={{ marginBottom: 4 }}>{item.message}</div>
                    <div style={{ fontSize: 12, color: token.colorTextSecondary }}>
                      {getRelativeTime(item.createdAt)}
                    </div>
                  </div>
                }
              />
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
};

export default Notifications;
