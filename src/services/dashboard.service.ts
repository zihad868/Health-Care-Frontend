import { api } from './api';
import type { ApiResponse } from '@/types';

export interface DashboardOverview {
  totalPatients: number;
  todaysAppointments: number;
  completedAppointments: number;
  pendingAppointments: number;
  availableDoctors: number;
  pendingLabTests: number;
  totalRevenue: number;
  outstandingPayments: number;
  monthlyRevenue?: Array<{ month: string; revenue: number }>;
  appointmentTrends?: Array<{ date: string; count: number }>;
  branchPerformance?: Array<{ branchName: string; revenue: number; appointments: number }>;
}

export const dashboardService = {
  async getOverview(branchId?: string | null): Promise<ApiResponse<DashboardOverview>> {
    const { data } = await api.get<ApiResponse<DashboardOverview>>('/dashboard/overview', {
      params: branchId ? { branchId } : undefined,
    });
    return data;
  },
};

