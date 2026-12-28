import { api } from './api';
import type { ApiResponse, Appointment } from '@/types';

export const appointmentService = {
  async getAll(params?: Record<string, unknown>): Promise<ApiResponse<Appointment[]>> {
    const { data } = await api.get<ApiResponse<Appointment[]>>('/appointments', { params });
    return data;
  },
  async getById(id: string): Promise<ApiResponse<Appointment>> {
    const { data } = await api.get<ApiResponse<Appointment>>(`/appointments/${id}`);
    return data;
  },
  async getAvailableSlots(params: {
    doctorId: string;
    branchId: string;
    date: string;
  }): Promise<ApiResponse<string[]>> {
    const { data } = await api.get<ApiResponse<string[]>>('/appointments/available-slots', {
      params,
    });
    return data;
  },
  async create(payload: Record<string, unknown>): Promise<ApiResponse<Appointment>> {
    const { data } = await api.post<ApiResponse<Appointment>>('/appointments', payload);
    return data;
  },
  async updateStatus(
    id: string,
    status: string,
    notes?: string
  ): Promise<ApiResponse<Appointment>> {
    const { data } = await api.patch<ApiResponse<Appointment>>(`/appointments/${id}/status`, {
      status,
      notes,
    });
    return data;
  },
  async cancel(id: string, reason?: string): Promise<ApiResponse<Appointment>> {
    const { data } = await api.patch<ApiResponse<Appointment>>(`/appointments/${id}/cancel`, {
      reason,
    });
    return data;
  },
};

