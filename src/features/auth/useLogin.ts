import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { apiClient, getApiErrorMessage } from '@/lib/api-client'
import { useAuthStore } from '@/stores/auth.store'
import type { User } from '@/types'

interface LoginPayload {
  email: string
  password: string
}

interface LoginResponse {
  user: User
  token: string
}

export const useLogin = () => {
  const login = useAuthStore((s) => s.login)
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const { data } = await apiClient.post<LoginResponse>('/auth/login', payload)
      return data
    },
    onSuccess: (data) => {
      login(data.user, data.token)
      toast.success('Signed in')
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, 'Could not sign in'))
    },
  })
}
