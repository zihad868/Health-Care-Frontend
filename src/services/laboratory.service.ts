import { api } from './api';
import type { ApiResponse, LabTestOrder } from '@/types';

export const laboratoryService = {
  async getOrders(params?: Record<string, unknown>): Promise<ApiResponse<LabTestOrder[]>> {
    const { data } = await api.get<ApiResponse<LabTestOrder[]>>('/laboratory/orders', { params });
    return data;
  },
  async collectSample(orderId: string, sampleId: string): Promise<ApiResponse<LabTestOrder>> {
    const { data } = await api.post<ApiResponse<LabTestOrder>>(
      `/laboratory/orders/${orderId}/collect-sample`,
      { sampleId }
    );
    return data;
  },
  async submitResults(
    orderId: string,
    payload: { resultData: Record<string, unknown>; notes?: string; isDraft?: boolean }
  ): Promise<ApiResponse<LabTestOrder>> {
    const { data } = await api.post<ApiResponse<LabTestOrder>>(
      `/laboratory/orders/${orderId}/results`,
      payload
    );
    return data;
  },
};

