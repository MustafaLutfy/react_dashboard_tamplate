import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, message } from 'antd';
import { LockOutlined, MailOutlined, ArrowRightOutlined, RocketOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import type { LoginCredentials } from '../../core/types';
import './Login.css';

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { mode } = useTheme();

  const onFinish = async (values: LoginCredentials) => {
    setLoading(true);
    try {
      const result = await login(values);
      if (result.success) {
        message.success(t('auth.loginSuccess'));
        navigate('/');
      } else {
        message.error(result.message || t('auth.loginFailed'));
      }
    } catch (error: any) {
      message.error(error.message || t('auth.loginFailed'));
    } finally {
      setLoading(false);
    }
  };

  const isDark = mode === 'dark';

  return (
    <div className={`login-container ${isDark ? 'dark' : 'light'}`}>
      {/* Animated Background */}
      <div className="login-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="grid-pattern"></div>
      </div>

      <div className="login-content">
        {/* Login Form - Centered */}
        <div className="login-form-section">
          <div className="login-card">
            <div className="brand-logo">
              <div className="logo-circle">
                <RocketOutlined style={{ fontSize: 48 }} />
              </div>
            </div>

            <div className="login-header">
              <h1 className="brand-title">Mustafa Admin Dashboard</h1>
              <h2 className="login-title">Welcome Back</h2>
              <p className="login-subtitle">Sign in to access your dashboard</p>
            </div>

            <Form
              name="login"
              onFinish={onFinish}
              autoComplete="off"
              size="large"
              className="login-form"
            >
              <Form.Item
                name="email"
                rules={[
                  { required: true, message: 'Please input your email!' },
                  { type: 'email', message: 'Please enter a valid email!' },
                ]}
              >
                <div className="input-wrapper">
                  <Input
                    prefix={<MailOutlined className="input-icon" />}
                    placeholder={t('auth.email')}
                    className="modern-input"
                  />
                </div>
              </Form.Item>

              <Form.Item
                name="password"
                rules={[{ required: true, message: 'Please input your password!' }]}
              >
                <div className="input-wrapper">
                  <Input.Password
                    prefix={<LockOutlined className="input-icon" />}
                    placeholder={t('auth.password')}
                    className="modern-input"
                  />
                </div>
              </Form.Item>

              <div className="form-options">
                <Form.Item name="rememberMe" valuePropName="checked" noStyle>
                  <Checkbox className="remember-checkbox">{t('auth.rememberMe')}</Checkbox>
                </Form.Item>
                <a href="#" className="forgot-link">Forgot password?</a>
              </div>

              <Form.Item style={{ marginBottom: 16 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                  className="login-button"
                >
                  <span>{t('auth.login')}</span>
                  {!loading && <ArrowRightOutlined style={{ marginLeft: 8 }} />}
                </Button>
              </Form.Item>

              <div className="demo-credentials">
                <div className="demo-badge">Demo Account</div>
                <div className="demo-info">
                  <div className="demo-row">
                    <MailOutlined style={{ marginRight: 8 }} />
                    <code>mustafa.lutfy@example.com</code>
                  </div>
                  <div className="demo-row">
                    <LockOutlined style={{ marginRight: 8 }} />
                    <code>password123</code>
                  </div>
                </div>
              </div>
            </Form>

            <div className="login-footer">
              <p>Don't have an account? <a href="#">Contact Admin</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
