import type { LoginCredentials, LoginResponse, ForgotPasswordRequest, ResetPasswordRequest, User, ApiResponse } from '../../core/types';
import { mockUsers } from '../../data/mock';
import { sleep } from '../../core/utils';

class AuthService {
  async login(credentials: LoginCredentials): Promise<ApiResponse<LoginResponse>> {
    await sleep(800);

    const user = mockUsers.find(u => u.email === credentials.email);

    if (!user || credentials.password !== 'password123') {
      return {
        success: false,
        data: {} as LoginResponse,
        message: 'Invalid email or password',
      };
    }

    if (user.status === 'inactive') {
      return {
        success: false,
        data: {} as LoginResponse,
        message: 'Your account is inactive. Please contact support.',
      };
    }

    const loginResponse: LoginResponse = {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        avatar: user.avatar,
        phone: user.phone,
        status: user.status,
        roleId: user.roleId,
        roleName: user.roleName,
        createdAt: user.createdAt,
        lastLogin: new Date(),
      },
      accessToken: `mock_access_token_${user.id}_${Date.now()}`,
      refreshToken: `mock_refresh_token_${user.id}_${Date.now()}`,
      expiresIn: 3600,
    };

    return {
      success: true,
      data: loginResponse,
      message: 'Login successful',
    };
  }

  async logout(): Promise<ApiResponse<void>> {
    await sleep(300);
    return {
      success: true,
      data: undefined,
      message: 'Logged out successfully',
    };
  }

  async forgotPassword(request: ForgotPasswordRequest): Promise<ApiResponse<void>> {
    await sleep(1000);

    const user = mockUsers.find(u => u.email === request.email);

    if (!user) {
      return {
        success: false,
        data: undefined,
        message: 'No account found with this email',
      };
    }

    return {
      success: true,
      data: undefined,
      message: 'Password reset instructions sent to your email',
    };
  }

  async resetPassword(request: ResetPasswordRequest): Promise<ApiResponse<void>> {
    await sleep(1000);

    if (request.password !== request.confirmPassword) {
      return {
        success: false,
        data: undefined,
        message: 'Passwords do not match',
      };
    }

    return {
      success: true,
      data: undefined,
      message: 'Password reset successfully',
    };
  }

  async getMe(token: string): Promise<ApiResponse<User>> {
    await sleep(500);

    const user = mockUsers[0];

    return {
      success: true,
      data: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        avatar: user.avatar,
        phone: user.phone,
        status: user.status,
        roleId: user.roleId,
        roleName: user.roleName,
        createdAt: user.createdAt,
        lastLogin: new Date(),
      },
    };
  }
}

export const authService = new AuthService();
