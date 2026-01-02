import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Card, Select, Switch, message, Row, Col } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { usersService, rolesService } from '../../services/api';
import type { CreateUserRequest, UpdateUserRequest, Role } from '../../core/types';

const UserForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [roles, setRoles] = useState<Role[]>([]);
  const [fetchingData, setFetchingData] = useState(false);

  const isEditMode = !!id;

  useEffect(() => {
    loadRoles();
    if (isEditMode) {
      loadUser();
    }
  }, [id]);

  const loadRoles = async () => {
    try {
      const response = await rolesService.getRoles(1, 100);
      if (response.success) {
        setRoles(response.data.data);
      }
    } catch (error) {
      message.error('Failed to load roles');
    }
  };

  const loadUser = async () => {
    setFetchingData(true);
    try {
      const response = await usersService.getUser(id!);
      if (response.success) {
        form.setFieldsValue({
          firstName: response.data.firstName,
          lastName: response.data.lastName,
          email: response.data.email,
          phone: response.data.phone,
          roleId: response.data.roleId,
          status: response.data.status === 'active',
        });
      } else {
        message.error(response.message);
        navigate('/users');
      }
    } catch (error) {
      message.error('Failed to load user');
    } finally {
      setFetchingData(false);
    }
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const payload = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone,
        roleId: values.roleId,
        status: values.status ? 'active' : 'inactive',
      };

      let response;
      if (isEditMode) {
        const updatePayload: UpdateUserRequest = payload;
        response = await usersService.updateUser(id!, updatePayload);
      } else {
        const createPayload: CreateUserRequest = {
          ...payload,
          password: values.password,
          status: payload.status as 'active' | 'inactive',
        };
        response = await usersService.createUser(createPayload);
      }

      if (response.success) {
        message.success(response.message);
        navigate('/users');
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(isEditMode ? 'Failed to update user' : 'Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Card title={isEditMode ? t('users.editUser') : t('users.createUser')}>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ status: true }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="firstName"
                label={t('users.firstName')}
                rules={[{ required: true, message: 'Please enter first name' }]}
              >
                <Input placeholder="First Name" disabled={fetchingData} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="lastName"
                label={t('users.lastName')}
                rules={[{ required: true, message: 'Please enter last name' }]}
              >
                <Input placeholder="Last Name" disabled={fetchingData} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="email"
                label={t('users.email')}
                rules={[
                  { required: true, message: 'Please enter email' },
                  { type: 'email', message: 'Please enter a valid email' },
                ]}
              >
                <Input placeholder="Email" disabled={isEditMode || fetchingData} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="phone"
                label={t('users.phone')}
              >
                <Input placeholder="Phone Number" disabled={fetchingData} />
              </Form.Item>
            </Col>
          </Row>

          {!isEditMode && (
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="password"
                  label={t('users.password')}
                  rules={[
                    { required: true, message: 'Please enter password' },
                    { min: 6, message: 'Password must be at least 6 characters' },
                  ]}
                >
                  <Input.Password placeholder="Password" />
                </Form.Item>
              </Col>
            </Row>
          )}

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="roleId"
                label={t('users.role')}
                rules={[{ required: true, message: 'Please select a role' }]}
              >
                <Select placeholder="Select Role" loading={roles.length === 0} disabled={fetchingData}>
                  {roles.map(role => (
                    <Select.Option key={role.id} value={role.id}>
                      {role.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="status"
                label={t('users.status')}
                valuePropName="checked"
              >
                <Switch checkedChildren="Active" unCheckedChildren="Inactive" disabled={fetchingData} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} style={{ marginRight: 8 }}>
              {isEditMode ? t('common.update') : t('common.create')}
            </Button>
            <Button onClick={() => navigate('/users')}>
              {t('common.cancel')}
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default UserForm;
