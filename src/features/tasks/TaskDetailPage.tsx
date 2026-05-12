import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/common/EmptyState'
import { formatDate, formatRelative } from '@/utils/formatDate'
import { formatFileSize } from '@/utils/formatFileSize'
import { usePageView } from '@/hooks/usePageView'
import { useTask } from './hooks/useTasks'
import { TASK_PRIORITY_SEVERITY, TASK_STATUS_SEVERITY } from './statusMaps'

export function TaskDetailPage() {
  usePageView('task-detail')
  const { id } = useParams<{ id: string }>()
  const { t } = useTranslation()
  const { data: task, isLoading, isError } = useTask(id)

  if (isError) {
    return <EmptyState title={t('tasks.notFound')} message={t('tasks.notFoundMessage')} />
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Link to="/tasks" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--color-text-muted)' }}>
        <ArrowLeft size={14} /> {t('common.back')}
      </Link>

      {isLoading || !task ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Skeleton width="40%" height={28} />
          <Skeleton width="80%" height={14} />
          <Skeleton width="60%" height={14} />
        </div>
      ) : (
        <article style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h1 style={{ fontSize: 28, fontWeight: 700 }}>{task.title}</h1>
          <div style={{ display: 'flex', gap: 8 }}>
            <Badge severity={TASK_STATUS_SEVERITY[task.status]} dot>
              {t(`tasks.status.${task.status}`)}
            </Badge>
            <Badge severity={TASK_PRIORITY_SEVERITY[task.priority]}>
              {t(`tasks.priority.${task.priority}`)}
            </Badge>
          </div>
          {task.description && (
            <p style={{ color: 'var(--color-text-muted)', maxWidth: 720 }}>{task.description}</p>
          )}
          <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
            <Field label={t('tasks.columns.assignee')}>
              {task.assignee ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Avatar name={task.assignee.name} size="sm" />
                  <span>{task.assignee.name}</span>
                </div>
              ) : (
                '—'
              )}
            </Field>
            <Field label={t('tasks.columns.dueDate')}>{formatDate(task.dueDate)}</Field>
            <Field label={t('tasks.columns.size')}>{formatFileSize(task.fileSize)}</Field>
            <Field label={t('tasks.detail.updated')}>{formatRelative(task.updatedAt)}</Field>
          </dl>
          <Link to="/tasks">
            <Button variant="secondary">{t('common.backToList')}</Button>
          </Link>
        </article>
      )}
    </div>
  )
}

function Field({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <dt style={{ fontSize: 12, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
        {label}
      </dt>
      <dd style={{ marginTop: 4 }}>{children}</dd>
    </div>
  )
}
