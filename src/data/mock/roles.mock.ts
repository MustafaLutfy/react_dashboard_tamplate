import type { Role } from '../../core/types';
import { mockPermissions } from './permissions.mock';

export const mockRoles: Role[] = [
  {
    id: '1',
    name: 'Super Admin',
    code: 'super_admin',
    description: 'Full system access with all permissions',
    permissions: mockPermissions,
    userCount: 2,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Admin',
    code: 'admin',
    description: 'Administrative access with most permissions',
    permissions: mockPermissions.filter(p =>
      !p.code.includes('delete') && p.code !== 'impersonation'
    ),
    userCount: 5,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-02-01'),
  },
  {
    id: '3',
    name: 'Manager',
    code: 'manager',
    description: 'Can manage users and orders',
    permissions: mockPermissions.filter(p =>
      p.module === 'Users Management' ||
      p.module === 'Orders Management' ||
      p.module === 'Dashboard'
    ),
    userCount: 8,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-02-10'),
  },
  {
    id: '4',
    name: 'Editor',
    code: 'editor',
    description: 'Can manage content and posts',
    permissions: mockPermissions.filter(p =>
      p.module === 'Content Management' ||
      p.module === 'Dashboard'
    ),
    userCount: 12,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-15'),
  },
  {
    id: '5',
    name: 'Viewer',
    code: 'viewer',
    description: 'Read-only access to most modules',
    permissions: mockPermissions.filter(p => p.code.includes('.view')),
    userCount: 20,
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-03-01'),
  },
];
