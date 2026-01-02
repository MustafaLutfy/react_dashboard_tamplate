import React from 'react';
import { Layout, Menu } from 'antd';
import {
  DashboardOutlined,
  TeamOutlined,
  LockOutlined,
  ShoppingCartOutlined,
  FileTextOutlined,
  BellOutlined,
  AuditOutlined,
  AreaChartOutlined,
  FlagOutlined,
  DesktopOutlined,
  SettingOutlined,
  AppstoreOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useThemeStyles } from '../../hooks/useThemeStyles';
import './Sidebar.css';

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
  onMenuClick?: () => void;
}


const Sidebar: React.FC<SidebarProps> = ({ collapsed, onMenuClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { colors, isDark } = useThemeStyles();

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined className="sidebar-icon" />,
      label: t('nav.dashboard'),
    },
    {
      key: '/users',
      icon: <TeamOutlined className="sidebar-icon" />,
      label: t('nav.users'),
    },
    {
      key: '/roles',
      icon: <LockOutlined className="sidebar-icon" />,
      label: t('nav.roles'),
    },
    {
      key: '/orders',
      icon: <ShoppingCartOutlined className="sidebar-icon" />,
      label: t('nav.orders'),
    },
    {
      key: '/posts',
      icon: <FileTextOutlined className="sidebar-icon" />,
      label: t('nav.posts'),
    },
    {
      key: '/notifications',
      icon: <BellOutlined className="sidebar-icon" />,
      label: t('nav.notifications'),
    },
    {
      key: '/audit-logs',
      icon: <AuditOutlined className="sidebar-icon" />,
      label: t('nav.audit'),
    },
    {
      key: '/reports',
      icon: <AreaChartOutlined className="sidebar-icon" />,
      label: t('nav.reports'),
    },
    {
      key: '/feature-flags',
      icon: <FlagOutlined className="sidebar-icon" />,
      label: t('nav.featureFlags'),
    },
    {
      key: '/system-health',
      icon: <DesktopOutlined className="sidebar-icon" />,
      label: t('nav.systemHealth'),
    },
    {
      key: '/settings',
      icon: <SettingOutlined className="sidebar-icon" />,
      label: t('nav.settings'),
    },
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      trigger={null}
      width={260}
      collapsedWidth={80}
      style={{
        overflow: 'auto',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        background: colors.background,
        boxShadow: `2px 0 12px ${colors.shadow}`,
        borderRight: `1px solid ${colors.border}`,
      }}
    >
      <div style={{
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'flex-start',
        padding: collapsed ? 0 : '0 24px',
        color: colors.primary,
        fontSize: collapsed ? 14 : 20,
        fontWeight: 'bold',
        borderBottom: `1px solid ${colors.border}`,
        background: colors.cardBackground,
        letterSpacing: '0.5px',
        gap: 12,
      }}>
        {collapsed ? (
          <AppstoreOutlined style={{ fontSize: 28, color: colors.primary }} />
        ) : (
          <>
            <AppstoreOutlined style={{ fontSize: 28 }} />
            <span style={{
              background: isDark ? 'linear-gradient(135deg, #177ddc 0%, #1765ad 100%)' : 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Mustafa Admin</span>
          </>
        )}
      </div>
      <Menu
        theme={isDark ? 'dark' : 'light'}
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => {
          navigate(key);
          onMenuClick?.();
        }}
        className="sidebar-menu"
      />
    </Sider>
  );
};

export default Sidebar;
