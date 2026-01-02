import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Card, Checkbox, message, Row, Col, Divider } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { rolesService } from '../../services/api';
import type { CreateRoleRequest, UpdateRoleRequest, PermissionModule } from '../../core/types';

const RoleForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [permissionModules, setPermissionModules] = useState<PermissionModule[]>([]);
  const [fetchingData, setFetchingData] = useState(false);

  const isEditMode = !!id;

  useEffect(() => {
    loadPermissions();
    if (isEditMode) {
      loadRole();
    }
  }, [id]);

  const loadPermissions = async () => {
    try {
      const response = await rolesService.getPermissionsByModule();
      if (response.success) {
        setPermissionModules(response.data);
      }
    } catch (error) {
      message.error('Failed to load permissions');
    }
  };

  const loadRole = async () => {
    setFetchingData(true);
    try {
      const response = await rolesService.getRole(id!);
      if (response.success) {
        form.setFieldsValue({
          name: response.data.name,
          code: response.data.code,
          description: response.data.description,
          permissionIds: response.data.permissions.map(p => p.id),
        });
      } else {
        message.error(response.message);
        navigate('/roles');
      }
    } catch (error) {
      message.error('Failed to load role');
    } finally {
      setFetchingData(false);
    }
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      let response;
      if (isEditMode) {
        const updatePayload: UpdateRoleRequest = {
          name: values.name,
          description: values.description,
          permissionIds: values.permissionIds || [],
        };
        response = await rolesService.updateRole(id!, updatePayload);
      } else {
        const createPayload: CreateRoleRequest = {
          name: values.name,
          code: values.code,
          description: values.description,
          permissionIds: values.permissionIds || [],
        };
        response = await rolesService.createRole(createPayload);
      }

      if (response.success) {
        message.success(response.message);
        navigate('/roles');
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(isEditMode ? 'Failed to update role' : 'Failed to create role');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectAll = (modulePermissions: string[]) => {
    const currentPermissions = form.getFieldValue('permissionIds') || [];
    const allSelected = modulePermissions.every(id => currentPermissions.includes(id));

    if (allSelected) {
      // Deselect all from this module
      const newPermissions = currentPermissions.filter((id: string) => !modulePermissions.includes(id));
      form.setFieldsValue({ permissionIds: newPermissions });
    } else {
      // Select all from this module
      const newPermissions = [...new Set([...currentPermissions, ...modulePermissions])];
      form.setFieldsValue({ permissionIds: newPermissions });
    }
  };

  return (
    <div>
      <Card title={isEditMode ? t('roles.editRole') : t('roles.createRole')}>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ permissionIds: [] }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label={t('roles.name')}
                rules={[{ required: true, message: 'Please enter role name' }]}
              >
                <Input placeholder="Role Name" disabled={fetchingData} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="code"
                label={t('roles.code')}
                rules={[{ required: true, message: 'Please enter role code' }]}
              >
                <Input
                  placeholder="ROLE_CODE"
                  disabled={isEditMode || fetchingData}
                  style={{ textTransform: 'uppercase' }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="description"
            label={t('roles.description')}
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <Input.TextArea
              placeholder="Role Description"
              rows={3}
              disabled={fetchingData}
            />
          </Form.Item>

          <Divider>Permissions</Divider>

          <Form.Item name="permissionIds">
            <div>
              {permissionModules.map((module) => {
                const modulePermissionIds = module.permissions.map(p => p.id);
                const currentPermissions = form.getFieldValue('permissionIds') || [];
                const allSelected = modulePermissionIds.every(id => currentPermissions.includes(id));

                return (
                  <Card
                    key={module.module}
                    size="small"
                    style={{ marginBottom: 16 }}
                    title={
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>{module.module}</span>
                        <Button
                          size="small"
                          type="link"
                          onClick={() => handleSelectAll(modulePermissionIds)}
                        >
                          {allSelected ? 'Deselect All' : 'Select All'}
                        </Button>
                      </div>
                    }
                  >
                    <Checkbox.Group style={{ width: '100%' }}>
                      <Row gutter={[16, 8]}>
                        {module.permissions.map((permission) => (
                          <Col span={8} key={permission.id}>
                            <Checkbox value={permission.id}>
                              <div>
                                <div style={{ fontWeight: 500 }}>{permission.name}</div>
                                <div style={{ fontSize: 12, color: '#888' }}>
                                  {permission.description}
                                </div>
                              </div>
                            </Checkbox>
                          </Col>
                        ))}
                      </Row>
                    </Checkbox.Group>
                  </Card>
                );
              })}
            </div>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} style={{ marginRight: 8 }}>
              {isEditMode ? t('common.update') : t('common.create')}
            </Button>
            <Button onClick={() => navigate('/roles')}>
              {t('common.cancel')}
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default RoleForm;
