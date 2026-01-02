import React, { use, useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Table, Typography, Spin } from 'antd';

import {
  UserOutlined,
  ShoppingCartOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useTranslation } from 'react-i18next';
import { dashboardService } from '../services/api';
import type { DashboardStats, ActivityLog, ChartDataPoint } from '../core/types';
import { getRelativeTime, formatCurrency } from '../core/utils';
import { useThemeStyles } from '../hooks/useThemeStyles';

const { Title } = Typography;

const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const { colors, isDark } = useThemeStyles();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activity, setActivity] = useState<ActivityLog[]>([]);
  const [orderTrend, setOrderTrend] = useState<ChartDataPoint[]>([]);
  const [revenueTrend, setRevenueTrend] = useState<ChartDataPoint[]>([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, activityRes, orderTrendRes, revenueTrendRes] = await Promise.all([
        dashboardService.getStats(),
        dashboardService.getActivityLogs(5),
        dashboardService.getOrderTrend('daily'),
        dashboardService.getRevenueTrend('daily'),
      ]);

      if (statsRes.success) setStats(statsRes.data);
      if (activityRes.success) setActivity(activityRes.data);
      if (orderTrendRes.success) setOrderTrend(orderTrendRes.data);
      if (revenueTrendRes.success) setRevenueTrend(revenueTrendRes.data);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <Spin size="large" />
      </div>
    );
  }

  const activityColumns = [
    {
      title: 'User',
      dataIndex: 'userName',
      key: 'userName',
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Time',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (timestamp: Date) => getRelativeTime(timestamp),
    },
  ];

  return (
    <div>
      <Title level={2}>{t('dashboard.title')}</Title>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('dashboard.totalUsers')}
              value={stats?.totalUsers}
              prefix={<UserOutlined />}
              suffix={
                <span style={{ fontSize: 14, color: colors.success }}>
                  <ArrowUpOutlined /> 12%
                </span>
              }
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('dashboard.totalOrders')}
              value={stats?.totalOrders}
              prefix={<ShoppingCartOutlined />}
              suffix={
                <span style={{ fontSize: 14, color: colors.success }}>
                  <ArrowUpOutlined /> 8%
                </span>
              }
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('dashboard.pendingOrders')}
              value={stats?.pendingOrders}
              prefix={<ClockCircleOutlined />}
              styles={{ content: { color: '#faad14' } }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('dashboard.revenue')}
              value={stats?.totalRevenue}
              prefix={<DollarOutlined />}
              precision={2}
              suffix={
                <span style={{ fontSize: 14, color: colors.success }}>
                  <ArrowUpOutlined /> {stats?.revenueChange}%
                </span>
              }
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card title={t('dashboard.ordersChart')}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={orderTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.border} />
                <XAxis dataKey="label" stroke={colors.text} />
                <YAxis stroke={colors.text} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: colors.cardBackground,
                    border: `1px solid ${colors.border}`,
                    color: colors.text
                  }}
                />
                <Legend wrapperStyle={{ color: colors.text }} />
                <Line type="monotone" dataKey="value" stroke={colors.primary} strokeWidth={2} name="Orders" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title={t('dashboard.revenueChart')}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.border} />
                <XAxis dataKey="label" stroke={colors.text} />
                <YAxis stroke={colors.text} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: colors.cardBackground,
                    border: `1px solid ${colors.border}`,
                    color: colors.text
                  }}
                />
                <Legend wrapperStyle={{ color: colors.text }} />
                <Line type="monotone" dataKey="value" stroke={colors.success} strokeWidth={2} name="Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={24}>
          <Card title={t('dashboard.recentActivity')}>
            <Table
              dataSource={activity}
              columns={activityColumns}
              rowKey="id"
              pagination={false}
              scroll={{ x: 'max-content' }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
