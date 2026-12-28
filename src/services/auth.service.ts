import { api } from './api';
import type { ApiResponse, User } from '@/types';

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
}

export interface AuthResponseData {
  user: User;
  accessToken: string;
}

export const authService = {
  async login(payload: LoginPayload): Promise<ApiResponse<AuthResponseData>> {
    const { data } = await api.post<ApiResponse<AuthResponseData>>('/auth/login', payload);
    return data;
  },

  async register(payload: RegisterPayload): Promise<ApiResponse<AuthResponseData>> {
    const { data } = await api.post<ApiResponse<AuthResponseData>>('/auth/register', payload);
    return data;
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout');
  },

  async getMe(): Promise<ApiResponse<User>> {
    const { data } = await api.get<ApiResponse<User>>('/auth/me');
    return data;
  },

  async forgotPassword(email: string): Promise<ApiResponse<null>> {
    const { data } = await api.post<ApiResponse<null>>('/auth/forgot-password', { email });
    return data;
  },

  async resetPassword(token: string, password: string): Promise<ApiResponse<null>> {
    const { data } = await api.post<ApiResponse<null>>('/auth/reset-password', {
      token,
      password,
    });
    return data;
  },

  async refreshToken(): Promise<ApiResponse<{ accessToken: string }>> {
    const { data } = await api.post<ApiResponse<{ accessToken: string }>>('/auth/refresh-token');
    return data;
  },
};

