import { create } from 'zustand';
import type { Wallet } from '@/types';
import { mockWallet } from '@/mock/data';

interface WalletState {
  wallet: Wallet;
  addMoney: (amount: number, gateway: string) => Promise<void>;
  transfer: (phone: string, amount: number, remarks: string) => Promise<void>;
}

export const useWalletStore = create<WalletState>((set) => ({
  wallet: mockWallet,
  addMoney: async (amount, gateway) => {
    await new Promise((r) => setTimeout(r, 2000));
    set((state) => ({
      wallet: {
        ...state.wallet,
        cashBalance: state.wallet.cashBalance + amount,
        totalDeposited: state.wallet.totalDeposited + amount,
      },
    }));
  },
  transfer: async () => {
    await new Promise((r) => setTimeout(r, 2000));
  },
}));
