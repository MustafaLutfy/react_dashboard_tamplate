import React, { useEffect, useState } from 'react';
import { Table, Card, Switch, message, Tag, Input, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import type { ColumnsType } from 'antd/es/table';
import { settingsService } from '../services/api';
import type { FeatureFlag } from '../core/types';
import { formatDate } from '../core/utils';

const FeatureFlags: React.FC = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [flags, setFlags] = useState<FeatureFlag[]>([]);
  const [searchText, setSearchText] = useState('');
  const [updatingFlags, setUpdatingFlags] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadFeatureFlags();
  }, []);

  const loadFeatureFlags = async () => {
    setLoading(true);
    try {
      const response = await settingsService.getFeatureFlags();
      if (response.success) {
        setFlags(response.data);
      }
    } catch (error) {
      message.error('Failed to load feature flags');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (id: string, enabled: boolean) => {
    setUpdatingFlags(prev => new Set(prev).add(id));
    try {
      const response = await settingsService.updateFeatureFlag(id, { enabled });
      if (response.success) {
        message.success(`Feature ${enabled ? 'enabled' : 'disabled'} successfully`);
        loadFeatureFlags();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error('Failed to update feature flag');
    } finally {
      setUpdatingFlags(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const filteredFlags = flags.filter(flag =>
    flag.name.toLowerCase().includes(searchText.toLowerCase()) ||
    flag.code.toLowerCase().includes(searchText.toLowerCase()) ||
    flag.description.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns: ColumnsType<FeatureFlag> = [
    {
      title: 'Feature Name',
      dataIndex: 'name',
      key: 'name',
      render: (name, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{name}</div>
          <div style={{ fontSize: 12, color: '#888' }}>
            <code>{record.code}</code>
          </div>
        </div>
      ),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Environment',
      dataIndex: 'environment',
      key: 'environment',
      render: (environments: string[] | undefined) => (
        <div>
          {environments && environments.length > 0 ? (
            environments.map(env => (
              <Tag key={env} color="blue" style={{ marginBottom: 4 }}>
                {env}
              </Tag>
            ))
          ) : (
            <Tag color="default">All</Tag>
          )}
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'enabled',
      key: 'enabled',
      render: (enabled) => (
        <Tag color={enabled ? 'green' : 'red'}>
          {enabled ? 'ENABLED' : 'DISABLED'}
        </Tag>
      ),
      filters: [
        { text: 'Enabled', value: true },
        { text: 'Disabled', value: false },
      ],
      onFilter: (value, record) => record.enabled === value,
    },
    {
      title: 'Last Updated',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      render: (date) => formatDate(date),
      sorter: (a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime(),
    },
    {
      title: 'Toggle',
      key: 'toggle',
      align: 'center',
      render: (_, record) => (
        <Switch
          checked={record.enabled}
          loading={updatingFlags.has(record.id)}
          onChange={(checked) => handleToggle(record.id, checked)}
          checkedChildren="ON"
          unCheckedChildren="OFF"
        />
      ),
    },
  ];

  return (
    <div>
      <Card>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>Feature Flags</h2>
            <div style={{ fontSize: 14, color: '#888' }}>
              Total: {flags.length} | Enabled: {flags.filter(f => f.enabled).length} | Disabled: {flags.filter(f => !f.enabled).length}
            </div>
          </div>

          <Input
            placeholder="Search features..."
            prefix={<SearchOutlined />}
            style={{ width: 400 }}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
          />

          <Table
            columns={columns}
            dataSource={filteredFlags}
            rowKey="id"
            loading={loading}
            scroll={{ x: 'max-content' }}
            pagination={{
              pageSize: 20,
              showSizeChanger: true,
              showTotal: (total) => `Total ${total} feature flags`,
            }}
          />
        </Space>
      </Card>
    </div>
  );
};

export default FeatureFlags;
