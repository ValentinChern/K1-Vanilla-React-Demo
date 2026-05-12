import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { apiClient, getApiErrorMessage } from '@/lib/api-client'
import { queryClient } from '@/lib/query-client'
import type { PaginatedResponse, Task, TaskFilters } from '@/types'
import type { TaskActivityResponse } from '../tasks.types'

const TASKS_KEY = 'tasks'

const serializeFilters = (filters: TaskFilters): URLSearchParams => {
  const p = new URLSearchParams()
  if (filters.search) p.set('search', filters.search)
  filters.status?.forEach((s) => p.append('status', s))
  filters.priority?.forEach((s) => p.append('priority', s))
  if (filters.assigneeId) p.set('assigneeId', filters.assigneeId)
  filters.tags?.forEach((t) => p.append('tag', t))
  return p
}

export const useTasks = (filters: TaskFilters = {}) =>
  useQuery({
    queryKey: [TASKS_KEY, filters],
    queryFn: async () => {
      const params = serializeFilters(filters)
      const { data } = await apiClient.get<PaginatedResponse<Task>>(`/tasks?${params.toString()}`)
      return data
    },
  })

export const useTask = (id: string | undefined) =>
  useQuery({
    queryKey: [TASKS_KEY, 'detail', id],
    queryFn: async () => {
      const { data } = await apiClient.get<Task>(`/tasks/${id}`)
      return data
    },
    enabled: !!id,
  })

export const useTaskActivity = () =>
  useQuery({
    queryKey: [TASKS_KEY, 'activity'],
    queryFn: async () => {
      const { data } = await apiClient.get<TaskActivityResponse>('/tasks/stats/activity')
      return data
    },
  })

const invalidate = () => queryClient.invalidateQueries({ queryKey: [TASKS_KEY] })

export const useCreateTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: Partial<Task>) => {
      const { data } = await apiClient.post<Task>('/tasks', payload)
      return data
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: [TASKS_KEY] })
      toast.success('Task created')
    },
    onError: (err) => toast.error(getApiErrorMessage(err, 'Could not create task')),
  })
}

export const useUpdateTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: Partial<Task> }) => {
      const { data } = await apiClient.patch<Task>(`/tasks/${id}`, patch)
      return data
    },
    onSuccess: (data) => {
      qc.setQueryData([TASKS_KEY, 'detail', data.id], data)
      void qc.invalidateQueries({ queryKey: [TASKS_KEY] })
      toast.success('Task updated')
    },
    onError: (err) => toast.error(getApiErrorMessage(err, 'Could not update task')),
  })
}

export const useDeleteTask = () => {
  return useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/tasks/${id}`)
      return id
    },
    onSuccess: () => {
      void invalidate()
      toast.success('Task deleted')
    },
    onError: (err) => toast.error(getApiErrorMessage(err, 'Could not delete task')),
  })
}

export const useBulkDeleteTasks = () => {
  return useMutation({
    mutationFn: async (ids: string[]) => {
      await apiClient.post('/tasks/bulk-delete', { ids })
      return ids
    },
    onSuccess: (ids) => {
      void invalidate()
      toast.success(`${ids.length} task${ids.length === 1 ? '' : 's'} deleted`)
    },
    onError: (err) => toast.error(getApiErrorMessage(err, 'Bulk delete failed')),
  })
}
