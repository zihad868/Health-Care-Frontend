import { api } from './api';
import type { ApiResponse, AppNotification } from '@/types';

export const notificationService = {
  async getAll(params?: Record<string, unknown>): Promise<ApiResponse<AppNotification[]>> {
    const { data } = await api.get<ApiResponse<AppNotification[]>>('/notifications', { params });
    return data;
  },
  async markAsRead(id: string): Promise<ApiResponse<AppNotification>> {
    const { data } = await api.patch<ApiResponse<AppNotification>>(`/notifications/${id}/read`);
    return data;
  },
  async markAllAsRead(): Promise<ApiResponse<null>> {
    const { data } = await api.patch<ApiResponse<null>>('/notifications/read-all');
    return data;
  },
};

