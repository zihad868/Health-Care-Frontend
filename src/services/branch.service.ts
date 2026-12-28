import { api } from './api';
import type { ApiResponse, Branch } from '@/types';

export const branchService = {
  async getAll(params?: Record<string, unknown>): Promise<ApiResponse<Branch[]>> {
    const { data } = await api.get<ApiResponse<Branch[]>>('/branches', { params });
    return data;
  },
  async getById(id: string): Promise<ApiResponse<Branch>> {
    const { data } = await api.get<ApiResponse<Branch>>(`/branches/${id}`);
    return data;
  },
  async create(payload: Partial<Branch>): Promise<ApiResponse<Branch>> {
    const { data } = await api.post<ApiResponse<Branch>>('/branches', payload);
    return data;
  },
  async update(id: string, payload: Partial<Branch>): Promise<ApiResponse<Branch>> {
    const { data } = await api.patch<ApiResponse<Branch>>(`/branches/${id}`, payload);
    return data;
  },
};

