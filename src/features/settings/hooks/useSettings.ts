import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { apiClient, getApiErrorMessage } from '@/lib/api-client'
import type { AppSettings } from '@/types'

const SETTINGS_KEY = 'settings'

export const useSettings = () =>
  useQuery({
    queryKey: [SETTINGS_KEY],
    queryFn: async () => {
      const { data } = await apiClient.get<AppSettings>('/settings')
      return data
    },
  })

export const useUpdateSettings = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (patch: Partial<AppSettings>) => {
      const { data } = await apiClient.patch<AppSettings>('/settings', patch)
      return data
    },
    onSuccess: (data) => {
      qc.setQueryData([SETTINGS_KEY], data)
      toast.success('Settings saved')
    },
    onError: (err) => toast.error(getApiErrorMessage(err, 'Save failed')),
  })
}
