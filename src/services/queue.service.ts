import { api } from './api';
import type { ApiResponse, QueueItem } from '@/types';

export const queueService = {
  async getQueue(params?: Record<string, unknown>): Promise<ApiResponse<QueueItem[]>> {
    const { data } = await api.get<ApiResponse<QueueItem[]>>('/queue', { params });
    return data;
  },
  async checkIn(appointmentId: string): Promise<ApiResponse<QueueItem>> {
    const { data } = await api.post<ApiResponse<QueueItem>>('/queue/check-in', {
      appointmentId,
    });
    return data;
  },
  async callNext(doctorId: string, branchId: string): Promise<ApiResponse<QueueItem>> {
    const { data } = await api.post<ApiResponse<QueueItem>>('/queue/call-next', {
      doctorId,
      branchId,
    });
    return data;
  },
  async updateStatus(id: string, status: string): Promise<ApiResponse<QueueItem>> {
    const { data } = await api.patch<ApiResponse<QueueItem>>(`/queue/${id}/status`, {
      status,
    });
    return data;
  },
  async getMyQueueStatus(): Promise<ApiResponse<QueueItem | null>> {
    const { data } = await api.get<ApiResponse<QueueItem | null>>('/queue/my-status');
    return data;
  },
};

