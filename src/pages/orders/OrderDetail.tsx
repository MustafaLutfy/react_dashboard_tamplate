import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Descriptions, Tag, Steps, Table, Button, Space, message, Input, List, Avatar } from 'antd';
import { ArrowLeftOutlined, CheckOutlined, CloseOutlined, SendOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { ColumnsType } from 'antd/es/table';
import { ordersService } from '../../services/api';
import type { OrderDetail as OrderDetailType, OrderStatus, OrderItem, OrderStatusHistory, Comment } from '../../core/types';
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

const getStatusStep = (status: OrderStatus): number => {
  const steps: Record<OrderStatus, number> = {
    draft: 0,
    pending: 1,
    approved: 2,
    in_progress: 3,
    completed: 4,
    rejected: 1,
    cancelled: 1,
  };
  return steps[status] || 0;
};

const OrderDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<OrderDetailType | null>(null);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      loadOrder();
    }
  }, [id]);

  const loadOrder = async () => {
    setLoading(true);
    try {
      const response = await ordersService.getOrder(id!);
      if (response.success) {
        setOrder(response.data);
      } else {
        message.error(response.message);
        navigate('/orders');
      }
    } catch (error) {
      message.error('Failed to load order');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    setSubmitting(true);
    try {
      const response = await ordersService.approveOrder(id!, { comment });
      if (response.success) {
        message.success(response.message);
        setComment('');
        loadOrder();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error('Failed to approve order');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReject = async () => {
    if (!comment.trim()) {
      message.warning('Please provide a reason for rejection');
      return;
    }
    setSubmitting(true);
    try {
      const response = await ordersService.rejectOrder(id!, { reason: comment });
      if (response.success) {
        message.success(response.message);
        setComment('');
        loadOrder();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error('Failed to reject order');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddComment = async () => {
    if (!comment.trim()) return;

    setSubmitting(true);
    try {
      const response = await ordersService.addComment(id!, comment);
      if (response.success) {
        message.success('Comment added');
        setComment('');
        loadOrder();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error('Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  const itemColumns: ColumnsType<OrderItem> = [
    {
      title: 'Product',
      dataIndex: 'productName',
      key: 'productName',
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      align: 'center',
    },
    {
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
      render: (price) => formatCurrency(price, order?.currency || 'USD'),
    },
    {
      title: 'Total',
      dataIndex: 'totalPrice',
      key: 'totalPrice',
      render: (price) => formatCurrency(price, order?.currency || 'USD'),
    },
  ];

  if (loading || !order) {
    return (
      <Card loading={loading}>
        <div style={{ height: 400 }} />
      </Card>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/orders')}>
            Back
          </Button>
          {order.status === 'pending' && (
            <>
              <Button
                type="primary"
                icon={<CheckOutlined />}
                onClick={handleApprove}
                loading={submitting}
              >
                Approve
              </Button>
              <Button
                danger
                icon={<CloseOutlined />}
                onClick={handleReject}
                loading={submitting}
              >
                Reject
              </Button>
            </>
          )}
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Order Information">
            <Descriptions column={2} bordered>
              <Descriptions.Item label="Order Number" span={2}>
                <strong>{order.orderNumber}</strong>
              </Descriptions.Item>
              <Descriptions.Item label="Status" span={2}>
                <Tag color={getStatusColor(order.status)}>
                  {order.status.replace('_', ' ').toUpperCase()}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Customer">{order.customerName}</Descriptions.Item>
              <Descriptions.Item label="Email">{order.customerEmail}</Descriptions.Item>
              <Descriptions.Item label="Total Amount" span={2}>
                <strong style={{ fontSize: 18, color: '#1890ff' }}>
                  {formatCurrency(order.totalAmount, order.currency)}
                </strong>
              </Descriptions.Item>
              <Descriptions.Item label="Created At">{formatDate(order.createdAt)}</Descriptions.Item>
              <Descriptions.Item label="Updated At">{formatDate(order.updatedAt)}</Descriptions.Item>
              {order.assignedTo && (
                <Descriptions.Item label="Assigned To" span={2}>
                  {order.assignedTo}
                </Descriptions.Item>
              )}
              {order.shippingAddress && (
                <Descriptions.Item label="Shipping Address" span={2}>
                  {order.shippingAddress}
                </Descriptions.Item>
              )}
              {order.billingAddress && (
                <Descriptions.Item label="Billing Address" span={2}>
                  {order.billingAddress}
                </Descriptions.Item>
              )}
              {order.notes && (
                <Descriptions.Item label="Notes" span={2}>
                  {order.notes}
                </Descriptions.Item>
              )}
            </Descriptions>
          </Card>

          <Card title="Order Items" style={{ marginTop: 16 }}>
            <Table
              columns={itemColumns}
              dataSource={order.items}
              rowKey="id"
              pagination={false}
              scroll={{ x: 'max-content' }}
              summary={(pageData) => {
                const total = pageData.reduce((sum, item) => sum + item.totalPrice, 0);
                return (
                  <Table.Summary.Row>
                    <Table.Summary.Cell index={0} colSpan={3} align="right">
                      <strong>Total:</strong>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell index={1}>
                      <strong>{formatCurrency(total, order.currency)}</strong>
                    </Table.Summary.Cell>
                  </Table.Summary.Row>
                );
              }}
            />
          </Card>

          <Card title="Comments" style={{ marginTop: 16 }}>
            <List
              dataSource={order.comments}
              locale={{ emptyText: 'No comments yet' }}
              renderItem={(item: Comment) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={
                      <Avatar src={item.userAvatar} icon={!item.userAvatar && <UserOutlined />}>
                        {!item.userAvatar && item.userName.charAt(0)}
                      </Avatar>
                    }
                    title={item.userName}
                    description={
                      <div>
                        <div>{item.content}</div>
                        <div style={{ fontSize: 12, color: '#888', marginTop: 4 }}>
                          {formatDate(item.createdAt)}
                        </div>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
            <div style={{ marginTop: 16 }}>
              <Input.TextArea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
              />
              <Button
                type="primary"
                icon={<SendOutlined />}
                onClick={handleAddComment}
                loading={submitting}
                disabled={!comment.trim()}
                style={{ marginTop: 8 }}
              >
                Add Comment
              </Button>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Status Timeline">
            <Steps
              direction="vertical"
              current={getStatusStep(order.status)}
              status={order.status === 'rejected' || order.status === 'cancelled' ? 'error' : 'process'}
              items={[
                { title: 'Draft', description: 'Order created' },
                { title: 'Pending', description: 'Awaiting approval' },
                { title: 'Approved', description: 'Order approved' },
                { title: 'In Progress', description: 'Processing order' },
                { title: 'Completed', description: 'Order completed' },
              ]}
            />
          </Card>

          <Card title="Status History" style={{ marginTop: 16 }}>
            <List
              dataSource={order.statusHistory}
              renderItem={(item: OrderStatusHistory) => (
                <List.Item>
                  <List.Item.Meta
                    title={
                      <Tag color={getStatusColor(item.status)}>
                        {item.status.replace('_', ' ').toUpperCase()}
                      </Tag>
                    }
                    description={
                      <div>
                        <div>By: {item.changedByName}</div>
                        <div style={{ fontSize: 12, color: '#888' }}>
                          {formatDate(item.changedAt)}
                        </div>
                        {item.comment && (
                          <div style={{ fontSize: 12, marginTop: 4 }}>
                            {item.comment}
                          </div>
                        )}
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default OrderDetail;
