import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { apiClient, getApiErrorMessage } from '@/lib/api-client'
import type { TeamMember, UserRole } from '@/types'

interface TeamResponse {
  items: TeamMember[]
  total: number
}

interface TeamFilters {
  search?: string
  role?: UserRole
}

const TEAM_KEY = 'team'

export const useTeam = (filters: TeamFilters = {}) =>
  useQuery({
    queryKey: [TEAM_KEY, filters],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (filters.search) params.set('search', filters.search)
      if (filters.role) params.set('role', filters.role)
      const { data } = await apiClient.get<TeamResponse>(`/team?${params.toString()}`)
      return data
    },
  })

interface InvitePayload {
  email: string
  role: UserRole
  message?: string
}

export const useInviteMember = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: InvitePayload) => {
      const { data } = await apiClient.post<TeamMember>('/team/invite', payload)
      return data
    },
    onSuccess: (member) => {
      void qc.invalidateQueries({ queryKey: [TEAM_KEY] })
      toast.success(`Invited ${member.email}`)
    },
    onError: (err) => toast.error(getApiErrorMessage(err, 'Invite failed')),
  })
}
