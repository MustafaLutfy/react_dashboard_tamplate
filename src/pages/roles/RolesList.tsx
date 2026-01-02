import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Tag, message, Popconfirm, Card } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { ColumnsType } from 'antd/es/table';
import { rolesService } from '../../services/api';
import type { Role } from '../../core/types';
import { formatDate } from '../../core/utils';

const RolesList: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [roles, setRoles] = useState<Role[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    loadRoles();
  }, [page, pageSize]);

  const loadRoles = async () => {
    setLoading(true);
    try {
      const response = await rolesService.getRoles(page, pageSize);
      if (response.success) {
        setRoles(response.data.data);
        setTotal(response.data.total);
      }
    } catch (error) {
      message.error('Failed to load roles');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await rolesService.deleteRole(id);
      if (response.success) {
        message.success(response.message);
        loadRoles();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error('Failed to delete role');
    }
  };

  const columns: ColumnsType<Role> = [
    {
      title: t('roles.name'),
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: t('roles.code'),
      dataIndex: 'code',
      key: 'code',
      render: (code) => <Tag color="blue">{code}</Tag>,
    },
    {
      title: t('roles.description'),
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'User Count',
      dataIndex: 'userCount',
      key: 'userCount',
      render: (count) => <Tag color={count > 0 ? 'green' : 'default'}>{count}</Tag>,
    },
    {
      title: 'Permissions',
      dataIndex: 'permissions',
      key: 'permissions',
      render: (permissions) => <Tag>{permissions.length}</Tag>,
    },
    {
      title: 'Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => formatDate(date),
    },
    {
      title: t('common.actions'),
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => navigate(`/roles/${record.id}/edit`)}
          >
            {t('common.edit')}
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this role?"
            description={record.userCount > 0 ? `This role is assigned to ${record.userCount} users.` : undefined}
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
            <h2>{t('roles.title')}</h2>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => navigate('/roles/create')}
            >
              {t('roles.createRole')}
            </Button>
          </div>

          <Table
            columns={columns}
            dataSource={roles}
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
              showTotal: (total) => `Total ${total} roles`,
            }}
          />
        </Space>
      </Card>
    </div>
  );
};

export default RolesList;
