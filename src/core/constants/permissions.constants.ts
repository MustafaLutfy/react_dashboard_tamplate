export const PERMISSIONS = {
  // Users
  USERS_VIEW: 'users.view',
  USERS_CREATE: 'users.create',
  USERS_EDIT: 'users.edit',
  USERS_DELETE: 'users.delete',
  USERS_ACTIVATE: 'users.activate',
  USERS_DEACTIVATE: 'users.deactivate',

  // Roles
  ROLES_VIEW: 'roles.view',
  ROLES_CREATE: 'roles.create',
  ROLES_EDIT: 'roles.edit',
  ROLES_DELETE: 'roles.delete',

  // Orders
  ORDERS_VIEW: 'orders.view',
  ORDERS_CREATE: 'orders.create',
  ORDERS_EDIT: 'orders.edit',
  ORDERS_DELETE: 'orders.delete',
  ORDERS_APPROVE: 'orders.approve',
  ORDERS_REJECT: 'orders.reject',

  // Posts
  POSTS_VIEW: 'posts.view',
  POSTS_CREATE: 'posts.create',
  POSTS_EDIT: 'posts.edit',
  POSTS_DELETE: 'posts.delete',
  POSTS_PUBLISH: 'posts.publish',

  // Settings
  SETTINGS_VIEW: 'settings.view',
  SETTINGS_EDIT: 'settings.edit',

  // Audit
  AUDIT_VIEW: 'audit.view',

  // Reports
  REPORTS_VIEW: 'reports.view',
  REPORTS_CREATE: 'reports.create',
  REPORTS_EXPORT: 'reports.export',

  // Impersonation
  IMPERSONATION: 'impersonation',

  // Feature Flags
  FEATURE_FLAGS_VIEW: 'feature_flags.view',
  FEATURE_FLAGS_EDIT: 'feature_flags.edit',

  // Dashboard
  DASHBOARD_VIEW: 'dashboard.view',

  // Notifications
  NOTIFICATIONS_VIEW: 'notifications.view',
};

export const PERMISSION_MODULES = {
  USERS: 'Users Management',
  ROLES: 'Roles & Permissions',
  ORDERS: 'Orders Management',
  POSTS: 'Content Management',
  SETTINGS: 'Settings',
  AUDIT: 'Audit Trail',
  REPORTS: 'Reports',
  IMPERSONATION: 'Impersonation',
  FEATURE_FLAGS: 'Feature Flags',
  DASHBOARD: 'Dashboard',
  NOTIFICATIONS: 'Notifications',
};
