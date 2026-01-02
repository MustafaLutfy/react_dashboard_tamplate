export interface UserListItem {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  avatar?: string;
  phone?: string;
  status: 'active' | 'inactive';
  roleId: string;
  roleName: string;
  createdAt: Date;
  lastLogin?: Date;
}

export interface UserDetail extends UserListItem {
  address?: string;
  city?: string;
  country?: string;
  zipCode?: string;
  bio?: string;
  permissions: string[];
  updatedAt: Date;
}

export interface CreateUserRequest {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  roleId: string;
  password: string;
  status: 'active' | 'inactive';
}

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  phone?: string;
  roleId?: string;
  status?: 'active' | 'inactive';
  address?: string;
  city?: string;
  country?: string;
  zipCode?: string;
  bio?: string;
}

export interface UserFilters {
  search?: string;
  roleId?: string;
  status?: 'active' | 'inactive';
  dateFrom?: Date;
  dateTo?: Date;
}
