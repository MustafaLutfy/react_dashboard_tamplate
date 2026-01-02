import type { Permission, PermissionModule } from '../../core/types';
import { PERMISSIONS, PERMISSION_MODULES } from '../../core/constants';

export const mockPermissions: Permission[] = [
  // Users
  {
    id: '1',
    name: 'View Users',
    code: PERMISSIONS.USERS_VIEW,
    module: PERMISSION_MODULES.USERS,
    description: 'Can view users list and details',
  },
  {
    id: '2',
    name: 'Create Users',
    code: PERMISSIONS.USERS_CREATE,
    module: PERMISSION_MODULES.USERS,
    description: 'Can create new users',
  },
  {
    id: '3',
    name: 'Edit Users',
    code: PERMISSIONS.USERS_EDIT,
    module: PERMISSION_MODULES.USERS,
    description: 'Can edit existing users',
  },
  {
    id: '4',
    name: 'Delete Users',
    code: PERMISSIONS.USERS_DELETE,
    module: PERMISSION_MODULES.USERS,
    description: 'Can delete users',
  },
  {
    id: '5',
    name: 'Activate Users',
    code: PERMISSIONS.USERS_ACTIVATE,
    module: PERMISSION_MODULES.USERS,
    description: 'Can activate users',
  },
  {
    id: '6',
    name: 'Deactivate Users',
    code: PERMISSIONS.USERS_DEACTIVATE,
    module: PERMISSION_MODULES.USERS,
    description: 'Can deactivate users',
  },

  // Roles
  {
    id: '7',
    name: 'View Roles',
    code: PERMISSIONS.ROLES_VIEW,
    module: PERMISSION_MODULES.ROLES,
    description: 'Can view roles and permissions',
  },
  {
    id: '8',
    name: 'Create Roles',
    code: PERMISSIONS.ROLES_CREATE,
    module: PERMISSION_MODULES.ROLES,
    description: 'Can create new roles',
  },
  {
    id: '9',
    name: 'Edit Roles',
    code: PERMISSIONS.ROLES_EDIT,
    module: PERMISSION_MODULES.ROLES,
    description: 'Can edit existing roles',
  },
  {
    id: '10',
    name: 'Delete Roles',
    code: PERMISSIONS.ROLES_DELETE,
    module: PERMISSION_MODULES.ROLES,
    description: 'Can delete roles',
  },

  // Orders
  {
    id: '11',
    name: 'View Orders',
    code: PERMISSIONS.ORDERS_VIEW,
    module: PERMISSION_MODULES.ORDERS,
    description: 'Can view orders list and details',
  },
  {
    id: '12',
    name: 'Create Orders',
    code: PERMISSIONS.ORDERS_CREATE,
    module: PERMISSION_MODULES.ORDERS,
    description: 'Can create new orders',
  },
  {
    id: '13',
    name: 'Edit Orders',
    code: PERMISSIONS.ORDERS_EDIT,
    module: PERMISSION_MODULES.ORDERS,
    description: 'Can edit existing orders',
  },
  {
    id: '14',
    name: 'Delete Orders',
    code: PERMISSIONS.ORDERS_DELETE,
    module: PERMISSION_MODULES.ORDERS,
    description: 'Can delete orders',
  },
  {
    id: '15',
    name: 'Approve Orders',
    code: PERMISSIONS.ORDERS_APPROVE,
    module: PERMISSION_MODULES.ORDERS,
    description: 'Can approve orders',
  },
  {
    id: '16',
    name: 'Reject Orders',
    code: PERMISSIONS.ORDERS_REJECT,
    module: PERMISSION_MODULES.ORDERS,
    description: 'Can reject orders',
  },

  // Posts
  {
    id: '17',
    name: 'View Posts',
    code: PERMISSIONS.POSTS_VIEW,
    module: PERMISSION_MODULES.POSTS,
    description: 'Can view posts list and details',
  },
  {
    id: '18',
    name: 'Create Posts',
    code: PERMISSIONS.POSTS_CREATE,
    module: PERMISSION_MODULES.POSTS,
    description: 'Can create new posts',
  },
  {
    id: '19',
    name: 'Edit Posts',
    code: PERMISSIONS.POSTS_EDIT,
    module: PERMISSION_MODULES.POSTS,
    description: 'Can edit existing posts',
  },
  {
    id: '20',
    name: 'Delete Posts',
    code: PERMISSIONS.POSTS_DELETE,
    module: PERMISSION_MODULES.POSTS,
    description: 'Can delete posts',
  },
  {
    id: '21',
    name: 'Publish Posts',
    code: PERMISSIONS.POSTS_PUBLISH,
    module: PERMISSION_MODULES.POSTS,
    description: 'Can publish/unpublish posts',
  },

  // Settings
  {
    id: '22',
    name: 'View Settings',
    code: PERMISSIONS.SETTINGS_VIEW,
    module: PERMISSION_MODULES.SETTINGS,
    description: 'Can view system settings',
  },
  {
    id: '23',
    name: 'Edit Settings',
    code: PERMISSIONS.SETTINGS_EDIT,
    module: PERMISSION_MODULES.SETTINGS,
    description: 'Can edit system settings',
  },

  // Audit
  {
    id: '24',
    name: 'View Audit Logs',
    code: PERMISSIONS.AUDIT_VIEW,
    module: PERMISSION_MODULES.AUDIT,
    description: 'Can view audit trail',
  },

  // Reports
  {
    id: '25',
    name: 'View Reports',
    code: PERMISSIONS.REPORTS_VIEW,
    module: PERMISSION_MODULES.REPORTS,
    description: 'Can view reports',
  },
  {
    id: '26',
    name: 'Create Reports',
    code: PERMISSIONS.REPORTS_CREATE,
    module: PERMISSION_MODULES.REPORTS,
    description: 'Can create report templates',
  },
  {
    id: '27',
    name: 'Export Reports',
    code: PERMISSIONS.REPORTS_EXPORT,
    module: PERMISSION_MODULES.REPORTS,
    description: 'Can export reports',
  },

  // Impersonation
  {
    id: '28',
    name: 'Impersonate Users',
    code: PERMISSIONS.IMPERSONATION,
    module: PERMISSION_MODULES.IMPERSONATION,
    description: 'Can impersonate other users',
  },

  // Feature Flags
  {
    id: '29',
    name: 'View Feature Flags',
    code: PERMISSIONS.FEATURE_FLAGS_VIEW,
    module: PERMISSION_MODULES.FEATURE_FLAGS,
    description: 'Can view feature flags',
  },
  {
    id: '30',
    name: 'Edit Feature Flags',
    code: PERMISSIONS.FEATURE_FLAGS_EDIT,
    module: PERMISSION_MODULES.FEATURE_FLAGS,
    description: 'Can enable/disable feature flags',
  },

  // Dashboard
  {
    id: '31',
    name: 'View Dashboard',
    code: PERMISSIONS.DASHBOARD_VIEW,
    module: PERMISSION_MODULES.DASHBOARD,
    description: 'Can view dashboard',
  },

  // Notifications
  {
    id: '32',
    name: 'View Notifications',
    code: PERMISSIONS.NOTIFICATIONS_VIEW,
    module: PERMISSION_MODULES.NOTIFICATIONS,
    description: 'Can view notifications',
  },
];

export const getPermissionsByModule = (): PermissionModule[] => {
  const modules: { [key: string]: Permission[] } = {};

  mockPermissions.forEach(permission => {
    if (!modules[permission.module]) {
      modules[permission.module] = [];
    }
    modules[permission.module].push(permission);
  });

  return Object.keys(modules).map(module => ({
    module,
    permissions: modules[module],
  }));
};
