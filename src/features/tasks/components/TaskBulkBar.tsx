import { Trash2, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { Select, type SelectOption } from '@/components/ui/Select'
import { useBulkDeleteTasks, useUpdateTask } from '../hooks/useTasks'
import { TASK_STATUS_VALUES } from '../statusMaps'
import type { TaskStatus } from '@/types'
import styles from './TaskBulkBar.module.scss'

interface Props {
  selectedIds: string[]
  onClear: () => void
}

export function TaskBulkBar({ selectedIds, onClear }: Props) {
  const { t } = useTranslation()
  const bulkDelete = useBulkDeleteTasks()
  const update = useUpdateTask()

  if (selectedIds.length === 0) return null

  const statusOptions: SelectOption<TaskStatus>[] = TASK_STATUS_VALUES.map((s) => ({
    value: s,
    label: t(`tasks.status.${s}`),
  }))

  const handleStatusChange = async (status: TaskStatus) => {
    await Promise.all(selectedIds.map((id) => update.mutateAsync({ id, patch: { status } })))
    onClear()
  }

  return (
    <div className={styles.bar} role="region" aria-label={t('tasks.bulkActions')}>
      <span className={styles.label}>{t('tasks.bulkSelected', { count: selectedIds.length })}</span>
      <div style={{ width: 200 }}>
        <Select<SelectOption<TaskStatus>>
          options={statusOptions}
          placeholder={t('tasks.changeStatus') as string}
          onChange={(opt) => {
            const v = (opt as SelectOption<TaskStatus> | null)?.value
            if (v) void handleStatusChange(v)
          }}
        />
      </div>
      <Button
        variant="danger"
        iconStart={<Trash2 size={14} />}
        size="sm"
        onClick={async () => {
          await bulkDelete.mutateAsync(selectedIds)
          onClear()
        }}
        loading={bulkDelete.isPending}
      >
        {t('common.delete')}
      </Button>
      <Button variant="ghost" iconStart={<X size={14} />} size="sm" onClick={onClear}>
        {t('common.clear')}
      </Button>
    </div>
  )
}
