import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { walletService, type AddMoneyRequest, type TransferRequest } from '@/services/wallet.service'
import { useWalletStore } from '@/store/wallet-store'
import { QUERY_KEYS, STALE_TIMES } from '@/lib/constants'
import { toast } from 'sonner'

export function useWalletBalance() {
  const wallet = useWalletStore((s) => s.wallet)
  const setWallet = useWalletStore((s) => s.setWallet)

  return useQuery({
    queryKey: QUERY_KEYS.WALLET.BALANCE,
    queryFn: async () => {
      const balance = await walletService.getBalance()
      setWallet(balance)
      return balance
    },
    initialData: wallet,
    staleTime: STALE_TIMES.FREQUENT,
  })
}

export function useAddMoney() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: AddMoneyRequest) => walletService.addMoney(data),
    onSuccess: (response) => {
      const store = useWalletStore.getState()
      store.setWallet(response.wallet)
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.WALLET.BALANCE })
      toast.success('Money added successfully!')
    },
  })
}

export function useTransfer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: TransferRequest) => walletService.transfer(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.WALLET.BALANCE })
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.WALLET.TRANSACTIONS })
      toast.success('Transfer completed successfully!')
    },
  })
}
