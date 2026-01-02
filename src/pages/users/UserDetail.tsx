import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Avatar, Descriptions, Tag, Timeline, Button, Space, message } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, CalendarOutlined, EditOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { usersService } from '../../services/api';
import type { UserDetail as UserDetailType } from '../../core/types';
import { formatDate, getInitials } from '../../core/utils';

const UserDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<UserDetailType | null>(null);

  useEffect(() => {
    if (id) {
      loadUser();
    }
  }, [id]);

  const loadUser = async () => {
    setLoading(true);
    try {
      const response = await usersService.getUser(id!);
      if (response.success) {
        setUser(response.data);
      } else {
        message.error(response.message);
        navigate('/users');
      }
    } catch (error) {
      message.error('Failed to load user');
    } finally {
      setLoading(false);
    }
  };

  if (loading || !user) {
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
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/users')}>
            Back
          </Button>
          <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/users/${id}/edit`)}>
            {t('common.edit')}
          </Button>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={8}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <Avatar
                size={120}
                src={user.avatar}
                icon={!user.avatar && <UserOutlined />}
                style={{ backgroundColor: '#1890ff', marginBottom: 16 }}
              >
                {!user.avatar && getInitials(user.fullName)}
              </Avatar>
              <h2 style={{ marginBottom: 4 }}>{user.fullName}</h2>
              <Tag color="blue" style={{ marginBottom: 16 }}>{user.roleName}</Tag>
              <Tag color={user.status === 'active' ? 'green' : 'red'}>
                {user.status === 'active' ? t('users.active') : t('users.inactive')}
              </Tag>
            </div>

            <div style={{ marginTop: 24 }}>
              <Space direction="vertical" style={{ width: '100%' }}>
                <div>
                  <MailOutlined style={{ marginRight: 8, color: '#888' }} />
                  <span>{user.email}</span>
                </div>
                {user.phone && (
                  <div>
                    <PhoneOutlined style={{ marginRight: 8, color: '#888' }} />
                    <span>{user.phone}</span>
                  </div>
                )}
                <div>
                  <CalendarOutlined style={{ marginRight: 8, color: '#888' }} />
                  <span>Joined {formatDate(user.createdAt)}</span>
                </div>
              </Space>
            </div>
          </Card>

          {user.bio && (
            <Card title="Bio" style={{ marginTop: 16 }}>
              <p>{user.bio}</p>
            </Card>
          )}
        </Col>

        <Col xs={24} lg={16}>
          <Card title="User Information">
            <Descriptions column={2} bordered>
              <Descriptions.Item label="First Name">{user.firstName}</Descriptions.Item>
              <Descriptions.Item label="Last Name">{user.lastName}</Descriptions.Item>
              <Descriptions.Item label="Email">{user.email}</Descriptions.Item>
              <Descriptions.Item label="Phone">{user.phone || 'N/A'}</Descriptions.Item>
              <Descriptions.Item label="Role">{user.roleName}</Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag color={user.status === 'active' ? 'green' : 'red'}>
                  {user.status === 'active' ? 'Active' : 'Inactive'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Address" span={2}>
                {user.address ? `${user.address}, ${user.city}, ${user.country} ${user.zipCode}` : 'N/A'}
              </Descriptions.Item>
              <Descriptions.Item label="Created At">{formatDate(user.createdAt)}</Descriptions.Item>
              <Descriptions.Item label="Updated At">{formatDate(user.updatedAt)}</Descriptions.Item>
              {user.lastLogin && (
                <Descriptions.Item label="Last Login" span={2}>
                  {formatDate(user.lastLogin)}
                </Descriptions.Item>
              )}
            </Descriptions>
          </Card>

          <Card title="Permissions" style={{ marginTop: 16 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {user.permissions.length > 0 ? (
                user.permissions.map((permission, index) => (
                  <Tag key={index} color="blue">{permission}</Tag>
                ))
              ) : (
                <span style={{ color: '#888' }}>No permissions assigned</span>
              )}
            </div>
          </Card>

          <Card title="Activity Timeline" style={{ marginTop: 16 }}>
            <Timeline
              items={[
                {
                  children: `Account created - ${formatDate(user.createdAt)}`,
                  color: 'green',
                },
                {
                  children: `Last updated - ${formatDate(user.updatedAt)}`,
                  color: 'blue',
                },
                user.lastLogin && {
                  children: `Last login - ${formatDate(user.lastLogin)}`,
                  color: 'gray',
                },
              ].filter(Boolean)}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default UserDetail;
