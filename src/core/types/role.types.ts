export interface Permission {
  id: string;
  name: string;
  code: string;
  module: string;
  description: string;
}

export interface Role {
  id: string;
  name: string;
  code: string;
  description: string;
  permissions: Permission[];
  userCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateRoleRequest {
  name: string;
  code: string;
  description: string;
  permissionIds: string[];
}

export interface UpdateRoleRequest {
  name?: string;
  description?: string;
  permissionIds?: string[];
}

export interface PermissionModule {
  module: string;
  permissions: Permission[];
}
