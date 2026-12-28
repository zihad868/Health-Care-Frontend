import { api } from './api';
import type { ApiResponse, Gender, User, UserRole } from '@/types';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  dateOfBirth: string;
  gender: Gender;
  bloodGroup?: string;
  address?: string;
}

export interface AuthResponseData {
  user: User;
  accessToken: string;
}

interface RawUser extends Partial<User> {
  roleName?: UserRole;
}

function normalizeUser(raw: RawUser): User {
  return {
    id: raw.id || '',
    email: raw.email || '',
    firstName: raw.firstName || '',
    lastName: raw.lastName || '',
    phone: raw.phone,
    role: (raw.role || raw.roleName || 'PATIENT') as UserRole,
    status: raw.status || 'ACTIVE',
    branchId: raw.branchId ?? null,
    branch: raw.branch ?? null,
    createdAt: raw.createdAt || '',
  };
}

export const authService = {
  async login(payload: LoginPayload): Promise<ApiResponse<AuthResponseData>> {
    const { data } = await api.post<ApiResponse<{ user: RawUser; accessToken: string }>>(
      '/auth/login',
      payload
    );
    return {
      ...data,
      data: {
        user: normalizeUser(data.data.user),
        accessToken: data.data.accessToken,
      },
    };
  },

  async register(payload: RegisterPayload): Promise<ApiResponse<{ user: User; patient: unknown }>> {
    const { data } = await api.post<ApiResponse<{ user: RawUser; patient: unknown }>>(
      '/auth/register',
      payload
    );
    return {
      ...data,
      data: {
        user: normalizeUser(data.data.user),
        patient: data.data.patient,
      },
    };
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout');
  },

  async getMe(): Promise<ApiResponse<User>> {
    const { data } = await api.get<ApiResponse<RawUser>>('/auth/me');
    return {
      ...data,
      data: normalizeUser(data.data),
    };
  },

  async forgotPassword(email: string): Promise<ApiResponse<{ message: string; resetToken?: string }>> {
    const { data } = await api.post<ApiResponse<{ message: string; resetToken?: string }>>(
      '/auth/forgot-password',
      { email }
    );
    return data;
  },

  async resetPassword(token: string, newPassword: string): Promise<ApiResponse<null>> {
    const { data } = await api.post<ApiResponse<null>>('/auth/reset-password', {
      token,
      newPassword,
    });
    return data;
  },

  async refreshToken(): Promise<ApiResponse<{ accessToken: string }>> {
    const { data } = await api.post<ApiResponse<{ accessToken: string }>>('/auth/refresh-token');
    return data;
  },
};
