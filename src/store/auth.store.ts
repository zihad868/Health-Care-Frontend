import { create } from 'zustand';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  selectedBranchId: string | null;
  setAuth: (user: User, accessToken: string) => void;
  setAccessToken: (accessToken: string) => void;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setSelectedBranchId: (branchId: string | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: true,
  selectedBranchId: null,
  setAuth: (user, accessToken) =>
    set({
      user,
      accessToken,
      isAuthenticated: true,
      isLoading: false,
      selectedBranchId: user.branchId ?? null,
    }),
  setAccessToken: (accessToken) => set({ accessToken }),
  setUser: (user) =>
    set((state) => ({
      user,
      isAuthenticated: Boolean(user),
      selectedBranchId: state.selectedBranchId ?? user?.branchId ?? null,
    })),
  setLoading: (isLoading) => set({ isLoading }),
  setSelectedBranchId: (selectedBranchId) => set({ selectedBranchId }),
  logout: () =>
    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isLoading: false,
      selectedBranchId: null,
    }),
}));

