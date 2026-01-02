import type { UserListItem, UserDetail, CreateUserRequest, UpdateUserRequest, UserFilters, PaginatedResponse, ApiResponse } from '../../core/types';
import { mockUsers, getUserListItems } from '../../data/mock';
import { sleep, generateId } from '../../core/utils';

class UsersService {
  async getUsers(page: number = 1, pageSize: number = 10, filters?: UserFilters): Promise<ApiResponse<PaginatedResponse<UserListItem>>> {
    await sleep(600);

    let filtered = [...getUserListItems()];

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(u =>
        u.email.toLowerCase().includes(search) ||
        u.fullName.toLowerCase().includes(search)
      );
    }

    if (filters?.roleId) {
      filtered = filtered.filter(u => u.roleId === filters.roleId);
    }

    if (filters?.status) {
      filtered = filtered.filter(u => u.status === filters.status);
    }

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);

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

  async getUser(id: string): Promise<ApiResponse<UserDetail>> {
    await sleep(400);

    const user = mockUsers.find(u => u.id === id);

    if (!user) {
      return {
        success: false,
        data: {} as UserDetail,
        message: 'User not found',
      };
    }

    return {
      success: true,
      data: user,
    };
  }

  async createUser(request: CreateUserRequest): Promise<ApiResponse<UserDetail>> {
    await sleep(800);

    const existingUser = mockUsers.find(u => u.email === request.email);
    if (existingUser) {
      return {
        success: false,
        data: {} as UserDetail,
        message: 'User with this email already exists',
      };
    }

    const newUser: UserDetail = {
      id: generateId(),
      email: request.email,
      firstName: request.firstName,
      lastName: request.lastName,
      fullName: `${request.firstName} ${request.lastName}`,
      phone: request.phone,
      status: request.status,
      roleId: request.roleId,
      roleName: 'Manager',
      permissions: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Add to mock users array
    mockUsers.push(newUser);

    return {
      success: true,
      data: newUser,
      message: 'User created successfully',
    };
  }

  async updateUser(id: string, request: UpdateUserRequest): Promise<ApiResponse<UserDetail>> {
    await sleep(800);

    const user = mockUsers.find(u => u.id === id);

    if (!user) {
      return {
        success: false,
        data: {} as UserDetail,
        message: 'User not found',
      };
    }

    // Update the user in place
    Object.assign(user, request);
    user.fullName = `${request.firstName || user.firstName} ${request.lastName || user.lastName}`;
    user.updatedAt = new Date();

    return {
      success: true,
      data: user,
      message: 'User updated successfully',
    };
  }

  async deleteUser(id: string): Promise<ApiResponse<void>> {
    await sleep(600);

    const index = mockUsers.findIndex(u => u.id === id);

    if (index === -1) {
      return {
        success: false,
        data: undefined,
        message: 'User not found',
      };
    }

    // Remove from mock users array
    mockUsers.splice(index, 1);

    return {
      success: true,
      data: undefined,
      message: 'User deleted successfully',
    };
  }

  async activateUser(id: string): Promise<ApiResponse<UserDetail>> {
    await sleep(500);

    const user = mockUsers.find(u => u.id === id);

    if (!user) {
      return {
        success: false,
        data: {} as UserDetail,
        message: 'User not found',
      };
    }

    // Update the user in place
    user.status = 'active';
    user.updatedAt = new Date();

    return {
      success: true,
      data: user,
      message: 'User activated successfully',
    };
  }

  async deactivateUser(id: string): Promise<ApiResponse<UserDetail>> {
    await sleep(500);

    const user = mockUsers.find(u => u.id === id);

    if (!user) {
      return {
        success: false,
        data: {} as UserDetail,
        message: 'User not found',
      };
    }

    // Update the user in place
    user.status = 'inactive';
    user.updatedAt = new Date();

    return {
      success: true,
      data: user,
      message: 'User deactivated successfully',
    };
  }
}

export const usersService = new UsersService();
