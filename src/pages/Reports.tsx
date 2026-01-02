import React, { useState } from 'react';
import { Card, Form, Select, DatePicker, Button, Table, Space, Typography, Row, Col, Statistic, message } from 'antd';
import { FileExcelOutlined, FilePdfOutlined, FileTextOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { exportToCSV, exportToExcel, exportToPDF, prepareExportData } from '../core/utils';

const { Title } = Typography;
const { RangePicker } = DatePicker;

const Reports: React.FC = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState<any[]>([]);

  const handleGenerateReport = async (values: any) => {
    setLoading(true);
    // Simulate report generation
    setTimeout(() => {
      const mockData = [
        { id: '1', metric: t('reports.metrics.totalUsers'), value: 156, change: '+12%' },
        { id: '2', metric: t('reports.metrics.totalOrders'), value: 487, change: '+8%' },
        { id: '3', metric: t('reports.metrics.revenue'), value: '$156,890', change: '+12.5%' },
        { id: '4', metric: t('reports.metrics.activeSessions'), value: 42, change: '-3%' },
      ];
      setReportData(mockData);
      setLoading(false);
    }, 1500);
  };

  const columns = [
    {
      title: t('reports.metric'),
      dataIndex: 'metric',
      key: 'metric',
    },
    {
      title: t('reports.value'),
      dataIndex: 'value',
      key: 'value',
    },
    {
      title: t('reports.change'),
      dataIndex: 'change',
      key: 'change',
      render: (change: string) => (
        <span style={{ color: change.startsWith('+') ? '#52c41a' : '#ff4d4f' }}>
          {change}
        </span>
      ),
    },
  ];

  const handleExportCSV = () => {
    const exportData = prepareExportData(columns, reportData, 'Report');
    exportToCSV(exportData);
    message.success(t('reports.exportCSVSuccess'));
  };

  const handleExportExcel = () => {
    const exportData = prepareExportData(columns, reportData, 'Report');
    exportToExcel(exportData);
    message.success(t('reports.exportExcelSuccess'));
  };

  const handleExportPDF = () => {
    const exportData = prepareExportData(columns, reportData, 'Report');
    exportToPDF(exportData);
    message.success(t('reports.exportPDFSuccess'));
  };

  return (
    <div>
      <Title level={2}>{t('reports.title')}</Title>

      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card title={t('reports.generateReport')}>
            <Form layout="vertical" onFinish={handleGenerateReport}>
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item label={t('reports.reportType')} name="type" rules={[{ required: true }]}>
                    <Select placeholder={t('reports.selectReportType')}>
                      <Select.Option value="users">{t('reports.usersReport')}</Select.Option>
                      <Select.Option value="orders">{t('reports.ordersReport')}</Select.Option>
                      <Select.Option value="revenue">{t('reports.revenueReport')}</Select.Option>
                      <Select.Option value="activity">{t('reports.activityReport')}</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label={t('reports.dateRange')} name="dateRange" rules={[{ required: true }]}>
                    <RangePicker style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label={t('reports.groupBy')} name="groupBy">
                    <Select placeholder={t('reports.groupByPlaceholder')}>
                      <Select.Option value="day">{t('reports.daily')}</Select.Option>
                      <Select.Option value="week">{t('reports.weekly')}</Select.Option>
                      <Select.Option value="month">{t('reports.monthly')}</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item>
                <Button type="primary" htmlType="submit" loading={loading}>
                  {t('reports.generateReportButton')}
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {reportData.length > 0 && (
          <>
            <Col span={24}>
              <Card>
                <Space direction="vertical" style={{ width: '100%' }} size="large">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Title level={4} style={{ margin: 0 }}>{t('reports.reportResults')}</Title>
                    <Space>
                      <Button
                        icon={<FileExcelOutlined />}
                        onClick={handleExportExcel}
                        type="default"
                        style={{ background: '#217346', color: 'white', borderColor: '#217346' }}
                      >
                        {t('reports.exportExcel')}
                      </Button>
                      <Button
                        icon={<FilePdfOutlined />}
                        onClick={handleExportPDF}
                        type="default"
                        danger
                      >
                        {t('reports.exportPDF')}
                      </Button>
                      <Button
                        icon={<FileTextOutlined />}
                        onClick={handleExportCSV}
                        type="primary"
                      >
                        {t('reports.exportCSV')}
                      </Button>
                    </Space>
                  </div>

                  <Row gutter={16}>
                    <Col span={6}>
                      <Card>
                        <Statistic title={t('reports.totalRecords')} value={reportData.length} />
                      </Card>
                    </Col>
                    <Col span={6}>
                      <Card>
                        <Statistic title={t('reports.generated')} value={new Date().toLocaleDateString()} />
                      </Card>
                    </Col>
                  </Row>

                  <Table
                    columns={columns}
                    dataSource={reportData}
                    rowKey="id"
                    pagination={false}
                    scroll={{ x: 'max-content' }}
                  />
                </Space>
              </Card>
            </Col>
          </>
        )}
      </Row>
    </div>
  );
};

export default Reports;
