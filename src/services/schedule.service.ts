import { api } from './api';
import type { ApiResponse } from '@/types';

export interface DoctorSchedule {
  id: string;
  doctorId: string;
  branchId: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  slotDurationMinutes: number;
  isAvailable: boolean;
}

export const scheduleService = {
  async getByDoctor(doctorId: string): Promise<ApiResponse<DoctorSchedule[]>> {
    const { data } = await api.get<ApiResponse<DoctorSchedule[]>>(`/schedules/doctor/${doctorId}`);
    return data;
  },
  async create(payload: Partial<DoctorSchedule>): Promise<ApiResponse<DoctorSchedule>> {
    const { data } = await api.post<ApiResponse<DoctorSchedule>>('/schedules', payload);
    return data;
  },
  async update(id: string, payload: Partial<DoctorSchedule>): Promise<ApiResponse<DoctorSchedule>> {
    const { data } = await api.patch<ApiResponse<DoctorSchedule>>(`/schedules/${id}`, payload);
    return data;
  },
};

