import { api } from './api';
import type { ApiResponse, Invoice, InvoiceItem } from '@/types';

export const billingService = {
  async getInvoices(params?: Record<string, unknown>): Promise<ApiResponse<Invoice[]>> {
    const { data } = await api.get<ApiResponse<Invoice[]>>('/invoices', { params });
    return data;
  },
  async getInvoiceById(id: string): Promise<ApiResponse<Invoice>> {
    const { data } = await api.get<ApiResponse<Invoice>>(`/invoices/${id}`);
    return data;
  },
  async createInvoice(payload: {
    patientId: string;
    branchId: string;
    items: InvoiceItem[];
    discount?: number;
  }): Promise<ApiResponse<Invoice>> {
    const { data } = await api.post<ApiResponse<Invoice>>('/invoices', payload);
    return data;
  },
};

