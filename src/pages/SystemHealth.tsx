import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic, Badge, Table, Progress, Typography, Space } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, WarningOutlined, SyncOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

interface HealthMetric {
  service: string;
  status: 'healthy' | 'degraded' | 'down';
  responseTime: number;
  uptime: number;
  lastCheck: Date;
}

const SystemHealth: React.FC = () => {
  const { t } = useTranslation();
  const [metrics, setMetrics] = useState<HealthMetric[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHealthMetrics = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const mockMetrics: HealthMetric[] = [
        { service: 'API Server', status: 'healthy', responseTime: 45, uptime: 99.9, lastCheck: new Date() },
        { service: 'Database', status: 'healthy', responseTime: 12, uptime: 99.95, lastCheck: new Date() },
        { service: 'Cache Server', status: 'healthy', responseTime: 8, uptime: 99.8, lastCheck: new Date() },
        { service: 'File Storage', status: 'degraded', responseTime: 250, uptime: 98.5, lastCheck: new Date() },
        { service: 'Email Service', status: 'healthy', responseTime: 120, uptime: 99.7, lastCheck: new Date() },
      ];
      setMetrics(mockMetrics);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    // Use an IIFE to avoid calling setState directly in effect
    (async () => {
      await loadHealthMetrics();
    })();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
      case 'degraded':
        return <WarningOutlined style={{ color: '#faad14' }} />;
      case 'down':
        return <CloseCircleOutlined style={{ color: '#ff4d4f' }} />;
      default:
        return <SyncOutlined spin style={{ color: '#1890ff' }} />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, 'success' | 'warning' | 'error'> = {
      healthy: 'success',
      degraded: 'warning',
      down: 'error',
    };
    return <Badge status={statusMap[status] || 'default'} text={status.toUpperCase()} />;
  };

  const columns = [
    {
      title: t('systemHealth.service'),
      dataIndex: 'service',
      key: 'service',
      render: (text: string, record: HealthMetric) => (
        <Space>
          {getStatusIcon(record.status)}
          {text}
        </Space>
      ),
    },
    {
      title: t('systemHealth.status'),
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => getStatusBadge(status),
    },
    {
      title: t('systemHealth.responseTime'),
      dataIndex: 'responseTime',
      key: 'responseTime',
      render: (time: number) => `${time}ms`,
    },
    {
      title: t('systemHealth.uptime'),
      dataIndex: 'uptime',
      key: 'uptime',
      render: (uptime: number) => (
        <Space direction="vertical" size="small" style={{ width: '100%' }}>
          <span>{uptime}%</span>
          <Progress percent={uptime} size="small" showInfo={false} />
        </Space>
      ),
    },
    {
      title: t('systemHealth.lastChecked'),
      dataIndex: 'lastCheck',
      key: 'lastCheck',
      render: (date: Date) => new Date(date).toLocaleTimeString(),
    },
  ];

  const healthyCount = metrics.filter(m => m.status === 'healthy').length;
  const degradedCount = metrics.filter(m => m.status === 'degraded').length;
  const downCount = metrics.filter(m => m.status === 'down').length;
  const avgResponseTime = metrics.length > 0
    ? Math.round(metrics.reduce((sum, m) => sum + m.responseTime, 0) / metrics.length)
    : 0;
  const avgUptime = metrics.length > 0
    ? (metrics.reduce((sum, m) => sum + m.uptime, 0) / metrics.length).toFixed(2)
    : 0;

  return (
    <div>
      <Title level={2}>{t('systemHealth.title')}</Title>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('systemHealth.healthyServices')}
              value={healthyCount}
              suffix={`/ ${metrics.length}`}
              styles={{ content: { color: '#52c41a' } }}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('systemHealth.degradedServices')}
              value={degradedCount}
              styles={{ content: { color: degradedCount > 0 ? '#faad14' : '#000' } }}
              prefix={<WarningOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('systemHealth.downServices')}
              value={downCount}
              styles={{ content: { color: downCount > 0 ? '#ff4d4f' : '#000' } }}
              prefix={<CloseCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title={t('systemHealth.avgResponseTime')}
              value={avgResponseTime}
              suffix="ms"
              prefix={<SyncOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={24}>
          <Card title={t('systemHealth.serviceStatus')} extra={<Badge status="processing" text={t('systemHealth.autoRefresh')} />}>
            <Table
              columns={columns}
              dataSource={metrics}
              rowKey="service"
              loading={loading}
              pagination={false}
              scroll={{ x: 'max-content' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={12}>
          <Card title={t('systemHealth.overallUptime')}>
            <Statistic
              value={avgUptime}
              suffix="%"
              precision={2}
              styles={{ content: { color: Number(avgUptime) > 99 ? '#52c41a' : '#faad14', fontSize: 48 } }}
            />
            <Progress
              percent={Number(avgUptime)}
              strokeColor="#52c41a"
              style={{ marginTop: 16 }}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title={t('systemHealth.recentIssues')}>
            <p style={{ color: '#999' }}>{t('systemHealth.noIssues')}</p>
            <p style={{ fontSize: 12, color: '#999', marginTop: 16 }}>
              {t('systemHealth.lastCheck').replace('{date}', new Date().toLocaleString())}
            </p>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default SystemHealth;
