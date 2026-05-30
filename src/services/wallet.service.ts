import { apiClient } from './api-client'
import type { Wallet, Transaction } from '@/types'
import { API_ENDPOINTS } from '@/lib/constants'

export interface AddMoneyRequest {
  amount: number
  gateway: string
}

export interface TransferRequest {
  phone: string
  amount: number
  remarks?: string
}

export interface TransactionQuery {
  page?: number
  limit?: number
  status?: string
  type?: string
  startDate?: string
  endDate?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export const walletService = {
  async getBalance(): Promise<Wallet> {
    const response = await apiClient.get<Wallet>(API_ENDPOINTS.WALLET.BALANCE)
    return response.data
  },

  async addMoney(data: AddMoneyRequest): Promise<{ transactionId: string; wallet: Wallet }> {
    const response = await apiClient.post<{ transactionId: string; wallet: Wallet }>(
      API_ENDPOINTS.WALLET.ADD_MONEY,
      data,
    )
    return response.data
  },

  async transfer(data: TransferRequest): Promise<{ transactionId: string }> {
    const response = await apiClient.post<{ transactionId: string }>(
      API_ENDPOINTS.WALLET.TRANSFER,
      data,
    )
    return response.data
  },

  async getTransactions(query?: TransactionQuery): Promise<PaginatedResponse<Transaction>> {
    const response = await apiClient.get<PaginatedResponse<Transaction>>(
      API_ENDPOINTS.WALLET.TRANSACTIONS,
      { params: query },
    )
    return response.data
  },
}
