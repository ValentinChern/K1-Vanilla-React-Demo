export type { Task, TaskFilters, TaskPriority, TaskStatus } from '@/types'

export interface TaskActivityResponse {
  labels: string[]
  created: number[]
  completed: number[]
}
