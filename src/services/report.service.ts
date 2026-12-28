import { api } from './api';
import type { ApiResponse, DiagnosticReport } from '@/types';

export const reportService = {
  async getAll(params?: Record<string, unknown>): Promise<ApiResponse<DiagnosticReport[]>> {
    const { data } = await api.get<ApiResponse<DiagnosticReport[]>>('/reports', { params });
    return data;
  },
  async getById(id: string): Promise<ApiResponse<DiagnosticReport>> {
    const { data } = await api.get<ApiResponse<DiagnosticReport>>(`/reports/${id}`);
    return data;
  },
  async approve(id: string, findings?: string): Promise<ApiResponse<DiagnosticReport>> {
    const { data } = await api.patch<ApiResponse<DiagnosticReport>>(`/reports/${id}/approve`, {
      findings,
    });
    return data;
  },
};

