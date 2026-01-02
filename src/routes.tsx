import { createBrowserRouter, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Dashboard from './pages/Dashboard';
import ComingSoon from './pages/ComingSoon';
import MainLayout from './components/layout/MainLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Users
import UsersList from './pages/users/UsersList';
import UserForm from './pages/users/UserForm';
import UserDetail from './pages/users/UserDetail';

// Roles
import RolesList from './pages/roles/RolesList';
import RoleForm from './pages/roles/RoleForm';

// Orders
import OrdersList from './pages/orders/OrdersList';
import OrderDetail from './pages/orders/OrderDetail';

// Posts
import PostsList from './pages/posts/PostsList';
import PostForm from './pages/posts/PostForm';

// Settings
import SettingsLayout from './pages/settings/SettingsLayout';
import CompanyProfile from './pages/settings/CompanyProfile';

// Other
import Notifications from './pages/Notifications';
import AuditLogs from './pages/AuditLogs';
import FeatureFlags from './pages/FeatureFlags';
import Reports from './pages/Reports';
import SystemHealth from './pages/SystemHealth';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      // Users
      {
        path: 'users',
        children: [
          { index: true, element: <UsersList /> },
          { path: 'create', element: <UserForm /> },
          { path: ':id', element: <UserDetail /> },
          { path: ':id/edit', element: <UserForm /> },
        ],
      },
      // Roles
      {
        path: 'roles',
        children: [
          { index: true, element: <RolesList /> },
          { path: 'create', element: <RoleForm /> },
          { path: ':id/edit', element: <RoleForm /> },
        ],
      },
      // Orders
      {
        path: 'orders',
        children: [
          { index: true, element: <OrdersList /> },
          { path: ':id', element: <OrderDetail /> },
        ],
      },
      // Posts
      {
        path: 'posts',
        children: [
          { index: true, element: <PostsList /> },
          { path: 'create', element: <PostForm /> },
          { path: ':id/edit', element: <PostForm /> },
        ],
      },
      // Settings
      {
        path: 'settings',
        element: <SettingsLayout />,
        children: [
          { index: true, element: <Navigate to="/settings/company" replace /> },
          { path: 'company', element: <CompanyProfile /> },
          { path: 'system', element: <ComingSoon title="System Settings" /> },
          { path: 'security', element: <ComingSoon title="Security Settings" /> },
          { path: 'notifications', element: <ComingSoon title="Notification Settings" /> },
        ],
      },
      // Other Pages
      {
        path: 'notifications',
        element: <Notifications />,
      },
      {
        path: 'audit-logs',
        element: <AuditLogs />,
      },
      {
        path: 'feature-flags',
        element: <FeatureFlags />,
      },
      {
        path: 'reports',
        element: <Reports />,
      },
      {
        path: 'system-health',
        element: <SystemHealth />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
