import React, { useState, useEffect } from 'react';
import { Layout, Button, Dropdown, Avatar, Badge, Space, Switch } from 'antd';
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  GlobalOutlined,
  BulbOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { useThemeStyles } from '../../hooks/useThemeStyles';
import GlobalSearch from '../common/GlobalSearch';

const { Header } = Layout;

interface TopbarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const Topbar: React.FC<TopbarProps> = ({ collapsed, onToggle }) => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const { mode, toggleTheme } = useTheme();
  const { colors } = useThemeStyles();
  const [searchVisible, setSearchVisible] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchVisible(true);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
    },
    {
      key: 'settings',
      icon: <BulbOutlined />,
      label: 'Settings',
      onClick: () => navigate('/settings'),
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: t('auth.logout'),
      onClick: handleLogout,
    },
  ];

  const languageMenuItems: MenuProps['items'] = [
    {
      key: 'en',
      label: 'English',
      onClick: () => i18n.changeLanguage('en'),
    },
    {
      key: 'ar',
      label: 'العربية',
      onClick: () => i18n.changeLanguage('ar'),
    },
  ];

  return (
    <Header style={{
      padding: '0 24px',
      background: colors.background,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 10,
      boxShadow: `0 2px 8px ${colors.shadow}`,
      borderBottom: `1px solid ${colors.border}`,
    }}>
      <Button
        type="text"
        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={onToggle}
        style={{
          fontSize: 18,
          width: 40,
          height: 40,
        }}
      />

      <Space size="middle" style={{ alignItems: 'center' }}>
        <Button
          type="text"
          icon={<SearchOutlined />}
          onClick={() => setSearchVisible(true)}
          style={{
            fontSize: 14,
            height: 36,
            borderRadius: 6,
            padding: '0 12px',
          }}
        >
          <span style={{ marginLeft: 4 }}>Search</span>
          <kbd style={{
            marginLeft: 8,
            padding: '2px 6px',
            fontSize: 11,
            background: colors.code,
            border: `1px solid ${colors.border}`,
            borderRadius: 3,
            fontFamily: 'monospace',
            color: colors.text,
          }}>Ctrl+K</kbd>
        </Button>

        <Switch
          checked={mode === 'dark'}
          onChange={toggleTheme}
          title={mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        />

        <Dropdown menu={{ items: languageMenuItems }} placement="bottomRight">
          <Button
            type="text"
            icon={<GlobalOutlined />}
            style={{ fontSize: 16, width: 36, height: 36 }}
          />
        </Dropdown>

        <Badge count={5} offset={[-5, 5]}>
          <Button
            type="text"
            icon={<BellOutlined />}
            onClick={() => navigate('/notifications')}
            style={{ fontSize: 16, width: 36, height: 36 }}
          />
        </Badge>

        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
          <Space style={{
            cursor: 'pointer',
            padding: '4px 4px',
            borderRadius: 6,
            overflow: 'hidden',
            height: 50,
            transition: 'background 0.2s',
          }}
          className="user-dropdown-trigger"
          >
            <Avatar src={user?.avatar} icon={<UserOutlined />} size={32} />
            <span style={{ fontWeight: 500, color: colors.text }}>{user?.firstName} {user?.lastName}</span>
          </Space>
        </Dropdown>
      </Space>

      <GlobalSearch visible={searchVisible} onClose={() => setSearchVisible(false)} />
    </Header>
  );
};

export default Topbar;
