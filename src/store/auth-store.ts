import { create } from 'zustand';
import type { User, KYCInfo } from '@/types';
import { mockUser } from '@/mock/data';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  login: (phone: string, password: string) => Promise<void>;
  verifyOtp: (otp: string) => Promise<void>;
  logout: () => void;
  updateKYC: (kyc: Partial<KYCInfo>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: mockUser,
  isAuthenticated: true,
  isAuthLoading: false,
  login: async () => {
    set({ isAuthLoading: true });
    await new Promise((r) => setTimeout(r, 1500));
    set({ user: mockUser, isAuthenticated: true, isAuthLoading: false });
  },
  verifyOtp: async () => {
    set({ isAuthLoading: true });
    await new Promise((r) => setTimeout(r, 1000));
    set({ user: mockUser, isAuthenticated: true, isAuthLoading: false });
  },
  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
  updateKYC: () => {},
}));
