import { api } from './api';
import type { ApiResponse, Patient } from '@/types';

export const patientService = {
  async getAll(params?: Record<string, unknown>): Promise<ApiResponse<Patient[]>> {
    const { data } = await api.get<ApiResponse<Patient[]>>('/patients', { params });
    return data;
  },
  async getById(id: string): Promise<ApiResponse<Patient>> {
    const { data } = await api.get<ApiResponse<Patient>>(`/patients/${id}`);
    return data;
  },
  async create(payload: Partial<Patient>): Promise<ApiResponse<Patient>> {
    const { data } = await api.post<ApiResponse<Patient>>('/patients', payload);
    return data;
  },
  async update(id: string, payload: Partial<Patient>): Promise<ApiResponse<Patient>> {
    const { data } = await api.patch<ApiResponse<Patient>>(`/patients/${id}`, payload);
    return data;
  },
};

