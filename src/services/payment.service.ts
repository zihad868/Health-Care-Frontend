import { api } from './api';
import type { ApiResponse, Payment, PaymentMethod, Refund } from '@/types';

export const paymentService = {
  async getPayments(params?: Record<string, unknown>): Promise<ApiResponse<Payment[]>> {
    const { data } = await api.get<ApiResponse<Payment[]>>('/payments', { params });
    return data;
  },
  async recordPayment(payload: {
    invoiceId: string;
    amount: number;
    method: PaymentMethod;
    transactionRef?: string;
    notes?: string;
  }): Promise<ApiResponse<Payment>> {
    const { data } = await api.post<ApiResponse<Payment>>('/payments', payload);
    return data;
  },
  async getRefunds(params?: Record<string, unknown>): Promise<ApiResponse<Refund[]>> {
    const { data } = await api.get<ApiResponse<Refund[]>>('/refunds', { params });
    return data;
  },
  async createRefund(payload: {
    paymentId: string;
    amount: number;
    reason: string;
  }): Promise<ApiResponse<Refund>> {
    const { data } = await api.post<ApiResponse<Refund>>('/refunds', payload);
    return data;
  },
  async updateRefundStatus(
    id: string,
    status: 'APPROVED' | 'REJECTED'
  ): Promise<ApiResponse<Refund>> {
    const { data } = await api.patch<ApiResponse<Refund>>(`/refunds/${id}/status`, {
      status,
    });
    return data;
  },
};

