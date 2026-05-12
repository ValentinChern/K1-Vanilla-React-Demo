import type { BadgeSeverity } from '@/components/ui/Badge'
import type { TaskPriority, TaskStatus } from '@/types'

export const TASK_STATUS_SEVERITY: Record<TaskStatus, BadgeSeverity> = {
  todo: 'neutral',
  in_progress: 'info',
  done: 'success',
  cancelled: 'danger',
}

export const TASK_PRIORITY_SEVERITY: Record<TaskPriority, BadgeSeverity> = {
  low: 'neutral',
  medium: 'info',
  high: 'warning',
  critical: 'danger',
}

export const TASK_STATUS_VALUES: TaskStatus[] = ['todo', 'in_progress', 'done', 'cancelled']
export const TASK_PRIORITY_VALUES: TaskPriority[] = ['low', 'medium', 'high', 'critical']
