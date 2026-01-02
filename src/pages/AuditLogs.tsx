import React, { useEffect, useState } from 'react';
import { Table, Card, Input, Select, Space, Tag, DatePicker, Modal, message } from 'antd';
import { SearchOutlined, EyeOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import type { ColumnsType } from 'antd/es/table';
import { auditService } from '../services/api';
import type { AuditLog } from '../core/types';
import { formatDateTime } from '../core/utils';

const { RangePicker } = DatePicker;

interface AuditFilters {
  search?: string;
  action?: string;
  module?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

const AuditLogs: React.FC = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<AuditFilters>({});
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);

  useEffect(() => {
    loadAuditLogs();
  }, [page, pageSize, filters]);

  const loadAuditLogs = async () => {
    setLoading(true);
    try {
      const response = await auditService.getAuditLogs(page, pageSize, filters);
      if (response.success) {
        setLogs(response.data.data);
        setTotal(response.data.total);
      }
    } catch (error) {
      message.error(t('audit.failedToLoad'));
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (log: AuditLog) => {
    setSelectedLog(log);
    setDetailModalVisible(true);
  };

  const getActionColor = (action: string): string => {
    const actionLower = action.toLowerCase();
    if (actionLower.includes('create')) return 'green';
    if (actionLower.includes('update')) return 'blue';
    if (actionLower.includes('delete')) return 'red';
    if (actionLower.includes('login')) return 'cyan';
    if (actionLower.includes('logout')) return 'orange';
    return 'default';
  };

  const columns: ColumnsType<AuditLog> = [
    {
      title: t('audit.user'),
      dataIndex: 'userName',
      key: 'userName',
      render: (userName) => <strong>{userName}</strong>,
    },
    {
      title: t('audit.action'),
      dataIndex: 'action',
      key: 'action',
      render: (action) => (
        <Tag color={getActionColor(action)}>
          {action}
        </Tag>
      ),
    },
    {
      title: t('audit.module'),
      dataIndex: 'module',
      key: 'module',
      render: (module) => <Tag color="purple">{module}</Tag>,
    },
    {
      title: t('audit.entityId'),
      dataIndex: 'entityId',
      key: 'entityId',
      render: (id) => <code style={{ fontSize: 12 }}>{id}</code>,
    },
    {
      title: t('audit.ipAddress'),
      dataIndex: 'ipAddress',
      key: 'ipAddress',
      render: (ip) => <code style={{ fontSize: 12 }}>{ip}</code>,
    },
    {
      title: t('audit.timestamp'),
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (date) => formatDateTime(date),
      sorter: (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    },
    {
      title: t('audit.changes'),
      key: 'changes',
      render: (_, record) => {
        const hasChanges = record.oldValue || record.newValue;
        return hasChanges ? (
          <Tag color="blue">{t('audit.hasChanges')}</Tag>
        ) : (
          <Tag color="default">{t('audit.noChanges')}</Tag>
        );
      },
    },
    {
      title: t('common.actions'),
      key: 'actions',
      render: (_, record) => (
        <Space>
          <a onClick={() => handleViewDetails(record)}>
            <EyeOutlined /> {t('audit.viewDetails')}
          </a>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>{t('audit.title')}</h2>
          </div>

          <Space style={{ width: '100%' }} wrap>
            <Input
              placeholder={t('audit.searchPlaceholder')}
              prefix={<SearchOutlined />}
              style={{ width: 300 }}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              allowClear
            />
            <Select
              placeholder={t('audit.filterByAction')}
              style={{ width: 200 }}
              onChange={(value) => setFilters({ ...filters, action: value })}
              allowClear
            >
              <Select.Option value="CREATE">{t('audit.create')}</Select.Option>
              <Select.Option value="UPDATE">{t('audit.update')}</Select.Option>
              <Select.Option value="DELETE">{t('audit.delete')}</Select.Option>
              <Select.Option value="LOGIN">{t('audit.login')}</Select.Option>
              <Select.Option value="LOGOUT">{t('audit.logout')}</Select.Option>
            </Select>
            <Select
              placeholder={t('audit.filterByModule')}
              style={{ width: 200 }}
              onChange={(value) => setFilters({ ...filters, module: value })}
              allowClear
            >
              <Select.Option value="Users">{t('audit.users')}</Select.Option>
              <Select.Option value="Roles">{t('audit.roles')}</Select.Option>
              <Select.Option value="Orders">{t('audit.orders')}</Select.Option>
              <Select.Option value="Posts">{t('audit.posts')}</Select.Option>
              <Select.Option value="Settings">{t('audit.settings')}</Select.Option>
            </Select>
            <RangePicker
              showTime
              onChange={(dates) => {
                if (dates) {
                  setFilters({
                    ...filters,
                    dateFrom: dates[0]?.toDate(),
                    dateTo: dates[1]?.toDate(),
                  });
                } else {
                  const { dateFrom, dateTo, ...rest } = filters;
                  setFilters(rest);
                }
              }}
            />
          </Space>

          <Table
            columns={columns}
            dataSource={logs}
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
              showTotal: (total) => `${t('audit.totalLogs').replace('{total}', total.toString())}`,
            }}
          />
        </Space>
      </Card>

      <Modal
        title={t('audit.auditLogDetails')}
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={null}
        width={800}
      >
        {selectedLog && (
          <div>
            <Space direction="vertical" style={{ width: '100%' }} size="large">
              <div>
                <h4>{t('audit.generalInfo')}</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '8px', marginTop: 8 }}>
                  <strong>{t('audit.userLabel')}</strong>
                  <span>{selectedLog.userName}</span>

                  <strong>{t('audit.actionLabel')}</strong>
                  <Tag color={getActionColor(selectedLog.action)}>{selectedLog.action}</Tag>

                  <strong>{t('audit.moduleLabel')}</strong>
                  <Tag color="purple">{selectedLog.module}</Tag>

                  <strong>{t('audit.entityIdLabel')}</strong>
                  <code>{selectedLog.entityId}</code>

                  <strong>{t('audit.ipAddressLabel')}</strong>
                  <code>{selectedLog.ipAddress}</code>

                  <strong>{t('audit.timestampLabel')}</strong>
                  <span>{formatDateTime(selectedLog.timestamp)}</span>
                </div>
              </div>

              {selectedLog.oldValue && (
                <div>
                  <h4>{t('audit.oldValue')}</h4>
                  <pre style={{
                    backgroundColor: '#f5f5f5',
                    padding: 16,
                    borderRadius: 4,
                    overflow: 'auto',
                    maxHeight: 300
                  }}>
                    {JSON.stringify(selectedLog.oldValue, null, 2)}
                  </pre>
                </div>
              )}

              {selectedLog.newValue && (
                <div>
                  <h4>{t('audit.newValue')}</h4>
                  <pre style={{
                    backgroundColor: '#f5f5f5',
                    padding: 16,
                    borderRadius: 4,
                    overflow: 'auto',
                    maxHeight: 300
                  }}>
                    {JSON.stringify(selectedLog.newValue, null, 2)}
                  </pre>
                </div>
              )}
            </Space>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AuditLogs;
