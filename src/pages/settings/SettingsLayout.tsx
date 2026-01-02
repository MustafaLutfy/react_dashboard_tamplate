import React from 'react';
import { Card, Tabs } from 'antd';
import { BankOutlined, SettingOutlined, SafetyOutlined, BellOutlined } from '@ant-design/icons';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './SettingsLayout.css';

const SettingsLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  const getActiveTab = () => {
    const path = location.pathname;
    if (path.includes('/settings/company')) return 'company';
    if (path.includes('/settings/system')) return 'system';
    if (path.includes('/settings/security')) return 'security';
    if (path.includes('/settings/notifications')) return 'notifications';
    return 'company';
  };

  const handleTabChange = (key: string) => {
    navigate(`/settings/${key}`);
  };

  const items = [
    {
      key: 'company',
      label: (
        <span className="settings-tab-label">
          <BankOutlined className="settings-tab-icon" />
          Company Profile
        </span>
      ),
    },

  ];

  return (
    <div className="settings-container">
      <Card className="settings-card">
        <h2 className="settings-title">{t('settings.title')}</h2>
        <Tabs
          activeKey={getActiveTab()}
          onChange={handleTabChange}
          items={items}
          className="settings-tabs"
        />
        <div className="settings-content">
          <Outlet />
        </div>
      </Card>
    </div>
  );
};

export default SettingsLayout;
