import React, { useEffect, useState } from 'react';
import { Table, Button, Input, Select, Space, Tag, message, Card } from 'antd';
import { EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { ColumnsType } from 'antd/es/table';
import { ordersService } from '../../services/api';
import type { OrderListItem, OrderFilters, OrderStatus } from '../../core/types';
import { formatDate, formatCurrency } from '../../core/utils';

const getStatusColor = (status: OrderStatus): string => {
  const colors: Record<OrderStatus, string> = {
    draft: 'default',
    pending: 'orange',
    approved: 'green',
    rejected: 'red',
    in_progress: 'blue',
    completed: 'cyan',
    cancelled: 'red',
  };
  return colors[status] || 'default';
};

const OrdersList: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<OrderListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<OrderFilters>({});

  useEffect(() => {
    loadOrders();
  }, [page, pageSize, filters]);


  const loadOrders = async () => {
    setLoading(true);
    try {
      const response = await ordersService.getOrders(page, pageSize, filters);
      if (response.success) {
        setOrders(response.data.data);
        setTotal(response.data.total);
      }
    } catch (error) {
      message.error(t('orders.failedToLoad'));
    } finally {
      setLoading(false);
    }
  };

  const columns: ColumnsType<OrderListItem> = [
    {
      title: t('orders.orderNumber'),
      dataIndex: 'orderNumber',
      key: 'orderNumber',
      render: (orderNumber) => <strong>{orderNumber}</strong>,
    },
    {
      title: t('orders.customer'),
      dataIndex: 'customerName',
      key: 'customerName',
      render: (customerName, record) => (
        <div>
          <div>{customerName}</div>
          <div style={{ fontSize: 12, color: '#888' }}>{record.customerEmail}</div>
        </div>
      ),
    },
    {
      title: t('orders.status'),
      dataIndex: 'status',
      key: 'status',
      render: (status: OrderStatus) => (
        <Tag color={getStatusColor(status)}>
          {t(`orders.${status}`)}
        </Tag>
      ),
    },
    {
      title: t('orders.amount'),
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (amount, record) => formatCurrency(amount, record.currency),
      sorter: (a, b) => a.totalAmount - b.totalAmount,
    },
    {
      title: t('orders.date'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => formatDate(date),
      sorter: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    },
    {
      title: t('orders.assignedTo'),
      dataIndex: 'assignedTo',
      key: 'assignedTo',
      render: (assignedTo) => assignedTo || <span style={{ color: '#888' }}>{t('orders.unassigned')}</span>,
    },
    {
      title: t('common.actions'),
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/orders/${record.id}`)}
          >
            {t('orders.view')}
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>{t('orders.title')}</h2>
          </div>

          <Space style={{ width: '100%' }}>
            <Input
              placeholder={t('common.search')}
              prefix={<SearchOutlined />}
              style={{ width: 300 }}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              allowClear
            />
            <Select
              placeholder={t('orders.filterByStatus')}
              style={{ width: 200 }}
              onChange={(value) => setFilters({ ...filters, status: value })}
              allowClear
            >
              <Select.Option value="draft">{t('orders.draft')}</Select.Option>
              <Select.Option value="pending">{t('orders.pending')}</Select.Option>
              <Select.Option value="approved">{t('orders.approved')}</Select.Option>
              <Select.Option value="rejected">{t('orders.rejected')}</Select.Option>
              <Select.Option value="in_progress">{t('orders.inProgress')}</Select.Option>
              <Select.Option value="completed">{t('orders.completed')}</Select.Option>
              <Select.Option value="cancelled">{t('orders.cancelled')}</Select.Option>
            </Select>
          </Space>

          <Table
            columns={columns}
            dataSource={orders}
            rowKey="id"
            loading={loading}
            scroll={{ x: 'max-content' }}
            pagination={{
              current: page,
              pageSize,
              total,
              onChange: (p, ps) => {
                setPage(p);
                setPageSize(ps || 10);
              },
              showSizeChanger: true,
              showTotal: (total) => `${t('orders.totalOrders').replace('{total}', total.toString())}`,
            }}
          />
        </Space>
      </Card>
    </div>
  );
};

export default OrdersList;
