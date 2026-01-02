import React, { useEffect, useState } from 'react';
import { Form, Input, Button, message, Row, Col, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { settingsService } from '../../services/api';
import type { CompanyProfile as CompanyProfileType } from '../../core/types';
import './CompanyProfile.css';

const CompanyProfile: React.FC = () => {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(false);

  useEffect(() => {
    loadCompanyProfile();
  }, []);

  const loadCompanyProfile = async () => {
    setFetchingData(true);
    try {
      const response = await settingsService.getCompanyProfile();
      if (response.success) {
        form.setFieldsValue(response.data);
      }
    } catch (error) {
      message.error('Failed to load company profile');
    } finally {
      setFetchingData(false);
    }
  };

  const handleSubmit = async (values: CompanyProfileType) => {
    setLoading(true);
    try {
      const response = await settingsService.updateCompanyProfile(values);
      if (response.success) {
        message.success(response.message);
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error('Failed to update company profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="company-profile-container">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        className="company-profile-form"
      >
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item name="logo" label="Company Logo">
              <Upload
                maxCount={1}
                listType="picture"
                beforeUpload={() => false}
              >
                <Button icon={<UploadOutlined />}>Upload Logo</Button>
              </Upload>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="name"
              label="Company Name"
              rules={[{ required: true, message: 'Please enter company name' }]}
            >
              <Input placeholder="Company Name" disabled={fetchingData} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Please enter email' },
                { type: 'email', message: 'Please enter a valid email' },
              ]}
            >
              <Input placeholder="Email" disabled={fetchingData} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="phone"
              label="Phone"
              rules={[{ required: true, message: 'Please enter phone' }]}
            >
              <Input placeholder="Phone Number" disabled={fetchingData} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="website" label="Website">
              <Input placeholder="https://example.com" disabled={fetchingData} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              name="address"
              label="Address"
              rules={[{ required: true, message: 'Please enter address' }]}
            >
              <Input placeholder="Street Address" disabled={fetchingData} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="city"
              label="City"
              rules={[{ required: true, message: 'Please enter city' }]}
            >
              <Input placeholder="City" disabled={fetchingData} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="country"
              label="Country"
              rules={[{ required: true, message: 'Please enter country' }]}
            >
              <Input placeholder="Country" disabled={fetchingData} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="zipCode"
              label="ZIP Code"
              rules={[{ required: true, message: 'Please enter ZIP code' }]}
            >
              <Input placeholder="ZIP Code" disabled={fetchingData} />
            </Form.Item>
          </Col>
        </Row>


        <Row gutter={16}>
          <Col span={24}>
            <Form.Item name="description" label="Description">
              <Input.TextArea
                placeholder="Company Description"
                rows={4}
                disabled={fetchingData}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading}>
            {t('common.save')}
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default CompanyProfile;
