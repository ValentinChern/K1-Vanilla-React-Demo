import { useTranslation } from 'react-i18next'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { formatDate, isOverdue } from '@/utils/formatDate'
import { cn } from '@/utils/cn'
import type { Task } from '@/types'
import { TASK_PRIORITY_SEVERITY, TASK_STATUS_SEVERITY } from '../statusMaps'
import styles from './TaskCard.module.scss'

export interface TaskCardProps {
  task: Task
  onClick?: (task: Task) => void
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const { t } = useTranslation()
  const overdue = task.status !== 'done' && task.status !== 'cancelled' && isOverdue(task.dueDate)
  const completed = task.status === 'done'

  return (
    <article
      className={cn(
        styles.taskCard,
        overdue && styles['taskCard--overdue'],
        completed && styles['taskCard--completed'],
      )}
      onClick={() => onClick?.(task)}
    >
      <div>
        <h3 className={styles.taskCard__title}>{task.title}</h3>
        <div className={styles.taskCard__meta}>
          <Badge severity={TASK_STATUS_SEVERITY[task.status]}>
            {t(`tasks.status.${task.status}`)}
          </Badge>
          <Badge severity={TASK_PRIORITY_SEVERITY[task.priority]}>
            {t(`tasks.priority.${task.priority}`)}
          </Badge>
          <span className={styles.taskCard__date}>
            {t('tasks.dueOn', { date: formatDate(task.dueDate) })}
          </span>
        </div>
      </div>
      {task.assignee && <Avatar name={task.assignee.name} size="sm" />}
    </article>
  )
}

export function TaskCardSkeleton() {
  return (
    <div className={styles.taskCard} aria-hidden>
      <div>
        <Skeleton width="70%" height={16} />
        <div className={styles.taskCard__meta}>
          <Skeleton width={70} height={20} />
          <Skeleton width={60} height={20} />
          <Skeleton width={90} height={12} />
        </div>
      </div>
      <Skeleton variant="circle" width={32} height={32} />
    </div>
  )
}
