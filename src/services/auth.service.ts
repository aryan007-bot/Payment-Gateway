import { apiClient, setTokens, clearTokens } from './api-client'
import type { User } from '@/types'
import { API_ENDPOINTS } from '@/lib/constants'

export interface LoginRequest {
  phone: string
  password: string
}

export interface VerifyOtpRequest {
  otp: string
  sessionId: string
}

export interface ForgotPasswordRequest {
  phone: string
}

export interface ResetPasswordRequest {
  token: string
  password: string
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
}

export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, data)
    const { accessToken, refreshToken } = response.data
    setTokens(accessToken, refreshToken)
    return response.data
  },

  async verifyOtp(data: VerifyOtpRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.VERIFY_OTP, data)
    const { accessToken, refreshToken } = response.data
    setTokens(accessToken, refreshToken)
    return response.data
  },

  async forgotPassword(data: ForgotPasswordRequest): Promise<{ sessionId: string }> {
    const response = await apiClient.post<{ sessionId: string }>(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, data)
    return response.data
  },

  async resetPassword(data: ResetPasswordRequest): Promise<void> {
    await apiClient.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, data)
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT)
    } finally {
      clearTokens()
    }
  },

  async getProfile(): Promise<User> {
    const response = await apiClient.get<User>('/auth/profile')
    return response.data
  },
}
