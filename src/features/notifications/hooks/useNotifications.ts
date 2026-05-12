import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/lib/api-client'
import { useUIStore } from '@/stores/ui.store'
import type { ActivityFeedItem, NotificationItem } from '@/types'

interface NotificationsResponse {
  items: NotificationItem[]
  unreadCount: number
}

const NOTI_KEY = 'notifications'

export const useNotifications = () => {
  const setNotificationCount = useUIStore((s) => s.setNotificationCount)
  const query = useQuery({
    queryKey: [NOTI_KEY],
    queryFn: async () => {
      const { data } = await apiClient.get<NotificationsResponse>('/notifications')
      return data
    },
    refetchInterval: 10_000,
  })

  useEffect(() => {
    if (query.data?.unreadCount !== undefined) {
      setNotificationCount(query.data.unreadCount)
    }
  }, [query.data?.unreadCount, setNotificationCount])

  return query
}

export const useMarkRead = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await apiClient.post(`/notifications/${id}/read`)
      return id
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [NOTI_KEY] }),
  })
}

export const useMarkAllRead = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async () => {
      await apiClient.post('/notifications/read-all')
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [NOTI_KEY] }),
  })
}

export const useActivityFeed = () =>
  useQuery({
    queryKey: ['activity-feed'],
    queryFn: async () => {
      const { data } = await apiClient.get<{ items: ActivityFeedItem[] }>('/notifications/activity')
      return data
    },
  })
