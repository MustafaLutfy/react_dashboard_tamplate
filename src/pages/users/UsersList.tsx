import React, { useEffect, useState } from 'react';
import { Table, Button, Input, Select, Space, Tag, message, Popconfirm, Card } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, CheckCircleOutlined, StopOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { ColumnsType } from 'antd/es/table';
import { usersService } from '../../services/api';
import type { UserListItem, UserFilters } from '../../core/types';
import { formatDate } from '../../core/utils';

const UsersList: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<UserListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<UserFilters>({});

  useEffect(() => {
    loadUsers();
  }, [page, pageSize, filters]);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const response = await usersService.getUsers(page, pageSize, filters);
      if (response.success) {
        setUsers(response.data.data);
        setTotal(response.data.total);
      }
    } catch (error) {
      message.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await usersService.deleteUser(id);
      if (response.success) {
        message.success(response.message);
        loadUsers();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error('Failed to delete user');
    }
  };

  const handleStatusChange = async (id: string, activate: boolean) => {
    try {
      const response = activate
        ? await usersService.activateUser(id)
        : await usersService.deactivateUser(id);

      if (response.success) {
        message.success(response.message);
        loadUsers();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error('Failed to update user status');
    }
  };

  const columns: ColumnsType<UserListItem> = [
    {
      title: t('users.firstName'),
      dataIndex: 'firstName',
      key: 'firstName',
    },
    {
      title: t('users.lastName'),
      dataIndex: 'lastName',
      key: 'lastName',
    },
    {
      title: t('users.email'),
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: t('users.role'),
      dataIndex: 'roleName',
      key: 'roleName',
      render: (roleName) => <Tag color="blue">{roleName}</Tag>,
    },
    {
      title: t('users.status'),
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? t('users.active') : t('users.inactive')}
        </Tag>
      ),
    },
    {
      title: 'Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => formatDate(date),
    },
    {
      title: t('users.actions'),
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => navigate(`/users/${record.id}/edit`)}
          >
            {t('common.edit')}
          </Button>
          {record.status === 'active' ? (
            <Button
              type="link"
              danger
              icon={<StopOutlined />}
              onClick={() => handleStatusChange(record.id, false)}
            >
              {t('users.deactivate')}
            </Button>
          ) : (
            <Button
              type="link"
              icon={<CheckCircleOutlined />}
              onClick={() => handleStatusChange(record.id, true)}
            >
              {t('users.activate')}
            </Button>
          )}
          <Popconfirm
            title="Are you sure you want to delete this user?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              {t('common.delete')}
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>{t('users.title')}</h2>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => navigate('/users/create')}
            >
              {t('users.createUser')}
            </Button>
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
              placeholder="Filter by status"
              style={{ width: 200 }}
              onChange={(value) => setFilters({ ...filters, status: value })}
              allowClear
            >
              <Select.Option value="active">Active</Select.Option>
              <Select.Option value="inactive">Inactive</Select.Option>
            </Select>
          </Space>

          <Table
            columns={columns}
            dataSource={users}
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
              showTotal: (total) => `Total ${total} users`,
            }}
          />
        </Space>
      </Card>
    </div>
  );
};

export default UsersList;
