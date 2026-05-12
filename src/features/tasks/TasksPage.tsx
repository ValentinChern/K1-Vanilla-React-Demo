import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { useDebounce } from '@/hooks/useDebounce'
import { usePageView } from '@/hooks/usePageView'
import { useTaskStore } from '@/stores/task.store'
import { TaskFilters } from './components/TaskFilters'
import { TaskTable } from './components/TaskTable'
import { TaskBulkBar } from './components/TaskBulkBar'
import { TaskFormSlideOver } from './components/TaskFormSlideOver'
import { useDeleteTask, useTasks } from './hooks/useTasks'
import type { Task } from '@/types'
import styles from './TasksPage.module.scss'

export function TasksPage() {
  usePageView('tasks')
  const { t } = useTranslation()
  const filters = useTaskStore((s) => s.filters)
  const selectedIds = useTaskStore((s) => s.selectedIds)
  const setSelected = useTaskStore((s) => s.setSelected)
  const resetFilters = useTaskStore((s) => s.resetFilters)

  const debouncedSearch = useDebounce(filters.search, 300)
  const queryFilters = { ...filters, search: debouncedSearch }
  const { data, isLoading } = useTasks(queryFilters)
  const deleteTask = useDeleteTask()

  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | undefined>()
  const [confirmDelete, setConfirmDelete] = useState<Task | null>(null)

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setFormOpen(true)
  }

  const handleAdd = () => {
    setEditingTask(undefined)
    setFormOpen(true)
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.header__title}>{t('tasks.title')}</h1>
          <p className={styles.header__subtitle}>{t('tasks.subtitle')}</p>
        </div>
        <Button iconStart={<Plus size={16} />} onClick={handleAdd}>
          {t('tasks.addTask')}
        </Button>
      </header>

      <TaskFilters />

      <TaskTable
        tasks={data?.items ?? []}
        isLoading={isLoading}
        selectedIds={selectedIds}
        onSelectedIdsChange={setSelected}
        onEdit={handleEdit}
        onDelete={(task) => setConfirmDelete(task)}
        onClearFilters={resetFilters}
      />

      <TaskBulkBar selectedIds={selectedIds} onClear={() => setSelected([])} />

      <TaskFormSlideOver
        open={formOpen}
        onOpenChange={(o) => {
          setFormOpen(o)
          if (!o) setEditingTask(undefined)
        }}
        task={editingTask}
      />

      <ConfirmDialog
        open={!!confirmDelete}
        onOpenChange={(o) => !o && setConfirmDelete(null)}
        title={t('tasks.deleteTitle')}
        description={t('tasks.deleteMessage', { title: confirmDelete?.title })}
        destructive
        confirmLabel={t('common.delete')}
        onConfirm={async () => {
          if (confirmDelete) await deleteTask.mutateAsync(confirmDelete.id)
        }}
      />
    </div>
  )
}
