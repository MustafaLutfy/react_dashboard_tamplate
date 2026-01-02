export const ROUTES = {
  // Auth
  LOGIN: '/login',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  // Dashboard
  DASHBOARD: '/',

  // Users
  USERS: '/users',
  USERS_CREATE: '/users/create',
  USERS_EDIT: '/users/:id/edit',
  USERS_DETAIL: '/users/:id',

  // Roles
  ROLES: '/roles',
  ROLES_CREATE: '/roles/create',
  ROLES_EDIT: '/roles/:id/edit',

  // Orders
  ORDERS: '/orders',
  ORDERS_CREATE: '/orders/create',
  ORDERS_EDIT: '/orders/:id/edit',
  ORDERS_DETAIL: '/orders/:id',

  // Posts
  POSTS: '/posts',
  POSTS_CREATE: '/posts/create',
  POSTS_EDIT: '/posts/:id/edit',
  POSTS_DETAIL: '/posts/:id',

  // Settings
  SETTINGS: '/settings',
  SETTINGS_COMPANY: '/settings/company',
  SETTINGS_SYSTEM: '/settings/system',
  SETTINGS_NOTIFICATIONS: '/settings/notifications',
  SETTINGS_SECURITY: '/settings/security',

  // Audit
  AUDIT_LOGS: '/audit-logs',

  // Notifications
  NOTIFICATIONS: '/notifications',

  // Reports
  REPORTS: '/reports',
  REPORTS_CREATE: '/reports/create',

  // Feature Flags
  FEATURE_FLAGS: '/feature-flags',

  // System Health
  SYSTEM_HEALTH: '/system-health',

  // Not Found
  NOT_FOUND: '*',
};
