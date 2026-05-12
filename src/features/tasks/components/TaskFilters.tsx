import { useTranslation } from 'react-i18next'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Select, type SelectOption } from '@/components/ui/Select'
import { useTaskStore } from '@/stores/task.store'
import { TASK_PRIORITY_VALUES, TASK_STATUS_VALUES } from '../statusMaps'
import type { TaskPriority, TaskStatus } from '@/types'
import styles from './TaskFilters.module.scss'

export function TaskFilters() {
  const { t } = useTranslation()
  const filters = useTaskStore((s) => s.filters)
  const patchFilters = useTaskStore((s) => s.patchFilters)
  const resetFilters = useTaskStore((s) => s.resetFilters)

  const statusOptions: SelectOption<TaskStatus>[] = TASK_STATUS_VALUES.map((s) => ({
    value: s,
    label: t(`tasks.status.${s}`),
  }))
  const priorityOptions: SelectOption<TaskPriority>[] = TASK_PRIORITY_VALUES.map((p) => ({
    value: p,
    label: t(`tasks.priority.${p}`),
  }))

  return (
    <div className={styles.bar}>
      <label className={styles.search} aria-label={t('tasks.searchPlaceholder')}>
        <Search size={16} className={styles.search__icon} />
        <input
          type="search"
          placeholder={t('tasks.searchPlaceholder') as string}
          value={filters.search ?? ''}
          onChange={(e) => patchFilters({ search: e.target.value || undefined })}
        />
      </label>
      <Select<SelectOption<TaskStatus>, true>
        isMulti
        placeholder={t('tasks.filterStatus') as string}
        options={statusOptions}
        value={statusOptions.filter((o) => filters.status?.includes(o.value))}
        onChange={(opts) =>
          patchFilters({
            status: (opts as SelectOption<TaskStatus>[]).map((o) => o.value).length
              ? (opts as SelectOption<TaskStatus>[]).map((o) => o.value)
              : undefined,
          })
        }
      />
      <Select<SelectOption<TaskPriority>, true>
        isMulti
        placeholder={t('tasks.filterPriority') as string}
        options={priorityOptions}
        value={priorityOptions.filter((o) => filters.priority?.includes(o.value))}
        onChange={(opts) =>
          patchFilters({
            priority: (opts as SelectOption<TaskPriority>[]).map((o) => o.value).length
              ? (opts as SelectOption<TaskPriority>[]).map((o) => o.value)
              : undefined,
          })
        }
      />
      <Button variant="ghost" onClick={resetFilters}>
        {t('common.clearFilters')}
      </Button>
    </div>
  )
}
