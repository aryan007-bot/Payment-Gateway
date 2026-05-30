import { useMutation, useQuery } from '@tanstack/react-query'
import { useAuthStore } from '@/store/auth-store'
import { authService, type LoginRequest, type VerifyOtpRequest } from '@/services/auth.service'
import { QUERY_KEYS, STALE_TIMES } from '@/lib/constants'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/lib/constants'

export function useLogin() {
  const setUser = useAuthStore((s) => s.setUser)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (response) => {
      setUser(response.user)
      navigate(ROUTES.DASHBOARD)
    },
  })
}

export function useVerifyOtp() {
  const setUser = useAuthStore((s) => s.setUser)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: VerifyOtpRequest) => authService.verifyOtp(data),
    onSuccess: (response) => {
      setUser(response.user)
      navigate(ROUTES.DASHBOARD)
    },
  })
}

export function useLogout() {
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      logout()
      navigate(ROUTES.LOGIN)
    },
    onError: () => {
      logout()
      navigate(ROUTES.LOGIN)
    },
  })
}

export function useProfile() {
  const user = useAuthStore((s) => s.user)
  const setUser = useAuthStore((s) => s.setUser)

  return useQuery({
    queryKey: QUERY_KEYS.AUTH.USER,
    queryFn: async () => {
      const profile = await authService.getProfile()
      setUser(profile)
      return profile
    },
    initialData: user ?? undefined,
    staleTime: STALE_TIMES.INFREQUENT,
    enabled: !!user,
  })
}
