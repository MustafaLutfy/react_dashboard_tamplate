import React from 'react';
import { Breadcrumb } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Breadcrumbs.css';

const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Breadcrumb path mapping
  const breadcrumbMap: Record<string, string> = {
    '': 'Dashboard',
    'users': t('nav.users'),
    'users/create': t('users.createUser'),
    'users/:id': t('users.title'),
    'users/:id/edit': t('common.edit'),
    'roles': t('nav.roles'),
    'roles/create': t('roles.createRole'),
    'roles/:id': t('roles.title'),
    'roles/:id/edit': t('common.edit'),
    'orders': t('nav.orders'),
    'orders/:id': t('orders.title'),
    'posts': t('nav.posts'),
    'posts/create': t('posts.createPost'),
    'posts/:id': t('posts.title'),
    'posts/:id/edit': t('common.edit'),
    'notifications': t('nav.notifications'),
    'audit-logs': t('nav.audit'),
    'reports': t('nav.reports'),
    'feature-flags': t('nav.featureFlags'),
    'system-health': t('nav.systemHealth'),
    'settings': t('nav.settings'),
    'settings/company': 'Company Profile',
    'settings/system': 'System Settings',
    'settings/security': 'Security',
    'settings/notifications': 'Notifications',
  };

  const generateBreadcrumbs = () => {
    const pathnames = location.pathname.split('/').filter((x) => x);
    const breadcrumbs = [
      {
        title: <HomeOutlined />,
        onClick: () => navigate('/'),
      },
    ];

    let cumulativePath = '';
    pathnames.forEach((value, index) => {
      cumulativePath += `/${value}`;
      const isLast = index === pathnames.length - 1;
      let label = breadcrumbMap[value] || value.charAt(0).toUpperCase() + value.slice(1);

      // Check for dynamic route patterns
      if (!breadcrumbMap[value] && value.match(/^[a-f0-9-]{36}$/i)) {
        label = 'Details';
      }

      breadcrumbs.push({
        title: label,
        onClick: !isLast ? () => navigate(cumulativePath) : undefined,
      });
    });

    return breadcrumbs;
  };

  // Hide breadcrumbs on home page
  if (location.pathname === '/') {
    return null;
  }

  return (
    <div className="breadcrumbs-wrapper">
      <Breadcrumb items={generateBreadcrumbs()} />
    </div>
  );
};

export default Breadcrumbs;
