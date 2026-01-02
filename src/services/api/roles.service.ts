import type { Role, CreateRoleRequest, UpdateRoleRequest, Permission, PermissionModule, PaginatedResponse, ApiResponse } from '../../core/types';
import { mockRoles, mockPermissions, getPermissionsByModule } from '../../data/mock';
import { sleep, generateId } from '../../core/utils';

class RolesService {
  async getRoles(page: number = 1, pageSize: number = 10): Promise<ApiResponse<PaginatedResponse<Role>>> {
    await sleep(600);

    const total = mockRoles.length;
    const start = (page - 1) * pageSize;
    const data = mockRoles.slice(start, start + pageSize);

    return {
      success: true,
      data: {
        data,
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  }

  async getRole(id: string): Promise<ApiResponse<Role>> {
    await sleep(400);

    const role = mockRoles.find(r => r.id === id);

    if (!role) {
      return {
        success: false,
        data: {} as Role,
        message: 'Role not found',
      };
    }

    return {
      success: true,
      data: role,
    };
  }

  async getPermissions(): Promise<ApiResponse<Permission[]>> {
    await sleep(400);

    return {
      success: true,
      data: mockPermissions,
    };
  }

  async getPermissionsByModule(): Promise<ApiResponse<PermissionModule[]>> {
    await sleep(400);

    return {
      success: true,
      data: getPermissionsByModule(),
    };
  }

  async createRole(request: CreateRoleRequest): Promise<ApiResponse<Role>> {
    await sleep(800);

    const existingRole = mockRoles.find(r => r.code === request.code);
    if (existingRole) {
      return {
        success: false,
        data: {} as Role,
        message: 'Role with this code already exists',
      };
    }

    const permissions = mockPermissions.filter(p => request.permissionIds.includes(p.id));

    const newRole: Role = {
      id: generateId(),
      name: request.name,
      code: request.code,
      description: request.description,
      permissions,
      userCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return {
      success: true,
      data: newRole,
      message: 'Role created successfully',
    };
  }

  async updateRole(id: string, request: UpdateRoleRequest): Promise<ApiResponse<Role>> {
    await sleep(800);

    const role = mockRoles.find(r => r.id === id);

    if (!role) {
      return {
        success: false,
        data: {} as Role,
        message: 'Role not found',
      };
    }

    const permissions = request.permissionIds
      ? mockPermissions.filter(p => request.permissionIds!.includes(p.id))
      : role.permissions;

    const updatedRole: Role = {
      ...role,
      name: request.name || role.name,
      description: request.description || role.description,
      permissions,
      updatedAt: new Date(),
    };

    return {
      success: true,
      data: updatedRole,
      message: 'Role updated successfully',
    };
  }

  async deleteRole(id: string): Promise<ApiResponse<void>> {
    await sleep(600);

    const role = mockRoles.find(r => r.id === id);

    if (!role) {
      return {
        success: false,
        data: undefined,
        message: 'Role not found',
      };
    }

    if (role.userCount > 0) {
      return {
        success: false,
        data: undefined,
        message: `Cannot delete role. ${role.userCount} users are assigned to this role.`,
      };
    }

    return {
      success: true,
      data: undefined,
      message: 'Role deleted successfully',
    };
  }
}

export const rolesService = new RolesService();
