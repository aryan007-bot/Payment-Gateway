import { create } from 'zustand';
import type { User, KYCInfo } from '@/types';
import { mockUser } from '@/mock/data';
import { getAccessToken, clearTokens } from '@/services/api-client';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  setUser: (user: User) => void;
  login: (phone: string, password: string) => Promise<void>;
  verifyOtp: (otp: string) => Promise<void>;
  logout: () => void;
  updateKYC: (kyc: Partial<KYCInfo>) => void;
}

const token = getAccessToken()
const hasToken = import.meta.env.VITE_ENABLE_MOCK === 'true' || !!token

export const useAuthStore = create<AuthState>((set) => ({
  user: hasToken ? mockUser : null,
  isAuthenticated: hasToken,
  isAuthLoading: false,
  setUser: (user) => set({ user, isAuthenticated: true }),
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
    clearTokens();
    set({ user: null, isAuthenticated: false });
  },
  updateKYC: () => {},
}));
