import { create } from 'zustand';
import type { Wallet } from '@/types';
import { mockWallet } from '@/mock/data';

interface WalletState {
  wallet: Wallet;
  setWallet: (wallet: Wallet) => void;
  addMoney: (amount: number, gateway: string) => Promise<void>;
  addMoneyOptimistic: (cashDelta: number, depositDelta: number) => void;
  transfer: (phone: string, amount: number, remarks: string) => Promise<void>;
}

export const useWalletStore = create<WalletState>((set) => ({
  wallet: mockWallet,
  setWallet: (wallet) => set({ wallet }),
  addMoneyOptimistic: (cashDelta, depositDelta) =>
    set((state) => ({
      wallet: {
        ...state.wallet,
        cashBalance: state.wallet.cashBalance + cashDelta,
        totalDeposited: state.wallet.totalDeposited + depositDelta,
      },
    })),
  addMoney: async (amount) => {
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
