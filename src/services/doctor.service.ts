import { api } from './api';
import type { ApiResponse, Doctor } from '@/types';

export const doctorService = {
  async getAll(params?: Record<string, unknown>): Promise<ApiResponse<Doctor[]>> {
    const { data } = await api.get<ApiResponse<Doctor[]>>('/doctors', { params });
    return data;
  },
  async getById(id: string): Promise<ApiResponse<Doctor>> {
    const { data } = await api.get<ApiResponse<Doctor>>(`/doctors/${id}`);
    return data;
  },
  async create(payload: Partial<Doctor>): Promise<ApiResponse<Doctor>> {
    const { data } = await api.post<ApiResponse<Doctor>>('/doctors', payload);
    return data;
  },
  async update(id: string, payload: Partial<Doctor>): Promise<ApiResponse<Doctor>> {
    const { data } = await api.patch<ApiResponse<Doctor>>(`/doctors/${id}`, payload);
    return data;
  },
};

