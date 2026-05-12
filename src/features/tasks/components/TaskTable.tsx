import { useMemo } from 'react'
import type { ColumnDef, RowSelectionState } from '@tanstack/react-table'
import { useTranslation } from 'react-i18next'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Select, type SelectOption } from '@/components/ui/Select'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/ui/Button'
import { ListChecks } from 'lucide-react'
import { formatDate, isOverdue } from '@/utils/formatDate'
import { formatFileSize } from '@/utils/formatFileSize'
import { useUpdateTask } from '../hooks/useTasks'
import { TASK_PRIORITY_SEVERITY, TASK_STATUS_SEVERITY, TASK_STATUS_VALUES } from '../statusMaps'
import { TaskRowActions } from './TaskRowActions'
import type { Task, TaskStatus } from '@/types'

interface Props {
  tasks: Task[]
  isLoading?: boolean
  selectedIds: string[]
  onSelectedIdsChange: (ids: string[]) => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
  onClearFilters: () => void
}

export function TaskTable({
  tasks,
  isLoading,
  selectedIds,
  onSelectedIdsChange,
  onEdit,
  onDelete,
  onClearFilters,
}: Props) {
  const { t } = useTranslation()
  const update = useUpdateTask()

  const rowSelection: RowSelectionState = useMemo(
    () => Object.fromEntries(selectedIds.map((id) => [id, true])),
    [selectedIds],
  )

  const statusOptions: SelectOption<TaskStatus>[] = TASK_STATUS_VALUES.map((s) => ({
    value: s,
    label: t(`tasks.status.${s}`),
  }))

  const columns = useMemo<ColumnDef<Task>[]>(() => {
    return [
      {
        id: 'select',
        header: ({ table }) => (
          <input
            type="checkbox"
            checked={table.getIsAllPageRowsSelected()}
            onChange={(e) => table.toggleAllPageRowsSelected(e.target.checked)}
            aria-label={t('common.selectAll')}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
            aria-label={t('common.select')}
          />
        ),
        size: 32,
        enableSorting: false,
      },
      {
        accessorKey: 'title',
        header: t('tasks.columns.title'),
        cell: ({ row }) => (
          <span style={{ fontWeight: 500 }}>{row.original.title}</span>
        ),
      },
      {
        accessorKey: 'status',
        header: t('tasks.columns.status'),
        cell: ({ row }) => (
          <div style={{ minWidth: 140 }} onClick={(e) => e.stopPropagation()}>
            <Select<SelectOption<TaskStatus>>
              options={statusOptions}
              value={statusOptions.find((o) => o.value === row.original.status)}
              menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
              styles={{ menuPortal: (base) => ({ ...base, zIndex: 1000 }) }}
              onChange={(opt) => {
                const value = (opt as SelectOption<TaskStatus> | null)?.value
                if (value && value !== row.original.status) {
                  update.mutate({ id: row.original.id, patch: { status: value } })
                }
              }}
            />
          </div>
        ),
      },
      {
        accessorKey: 'priority',
        header: t('tasks.columns.priority'),
        cell: ({ row }) => (
          <Badge severity={TASK_PRIORITY_SEVERITY[row.original.priority]}>
            {t(`tasks.priority.${row.original.priority}`)}
          </Badge>
        ),
      },
      {
        id: 'badge',
        header: t('tasks.columns.statusBadge'),
        cell: ({ row }) => (
          <Badge severity={TASK_STATUS_SEVERITY[row.original.status]} dot>
            {t(`tasks.status.${row.original.status}`)}
          </Badge>
        ),
        enableSorting: false,
      },
      {
        accessorKey: 'assigneeId',
        header: t('tasks.columns.assignee'),
        cell: ({ row }) =>
          row.original.assignee ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar name={row.original.assignee.name} size="sm" />
              <span>{row.original.assignee.name}</span>
            </div>
          ) : (
            <span style={{ color: 'var(--color-text-muted)' }}>—</span>
          ),
      },
      {
        accessorKey: 'dueDate',
        header: t('tasks.columns.dueDate'),
        cell: ({ row }) => {
          const overdue = isOverdue(row.original.dueDate) && row.original.status !== 'done'
          return (
            <span style={{ color: overdue ? 'var(--color-danger)' : 'inherit' }}>
              {formatDate(row.original.dueDate)}
            </span>
          )
        },
      },
      {
        accessorKey: 'fileSize',
        header: t('tasks.columns.size'),
        cell: ({ row }) => <span style={{ color: 'var(--color-text-muted)' }}>{formatFileSize(row.original.fileSize)}</span>,
      },
      {
        id: 'actions',
        header: '',
        cell: ({ row }) => (
          <div onClick={(e) => e.stopPropagation()}>
            <TaskRowActions
              task={row.original}
              onEdit={onEdit}
              onDuplicate={(task) =>
                update.mutate({ id: task.id, patch: { title: `${task.title} (copy)` } })
              }
              onDelete={onDelete}
            />
          </div>
        ),
        enableSorting: false,
      },
    ]
  }, [t, statusOptions, onEdit, onDelete, update])

  return (
    <DataTable<Task>
      data={tasks}
      columns={columns}
      isLoading={isLoading}
      getRowId={(row) => row.id}
      rowSelection={rowSelection}
      onRowSelectionChange={(state) => onSelectedIdsChange(Object.keys(state))}
      emptyState={
        <EmptyState
          icon={<ListChecks size={24} />}
          title={t('tasks.emptyTitle')}
          message={t('tasks.emptyMessage')}
          action={<Button variant="secondary" onClick={onClearFilters}>{t('common.clearFilters')}</Button>}
        />
      }
    />
  )
}

