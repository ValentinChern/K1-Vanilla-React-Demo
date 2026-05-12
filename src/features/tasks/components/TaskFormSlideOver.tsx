import { useTranslation } from 'react-i18next'
import { SlideOver } from '@/components/common/SlideOver'
import { useCreateTask, useUpdateTask } from '../hooks/useTasks'
import type { TaskFormData } from '../schemas/task.schema'
import type { Task } from '@/types'
import { TaskForm } from './TaskForm'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  task?: Task
}

export function TaskFormSlideOver({ open, onOpenChange, task }: Props) {
  const { t } = useTranslation()
  const create = useCreateTask()
  const update = useUpdateTask()
  const submitting = create.isPending || update.isPending

  const handleSubmit = async (values: TaskFormData) => {
    if (task) {
      await update.mutateAsync({ id: task.id, patch: values })
    } else {
      await create.mutateAsync(values)
    }
    onOpenChange(false)
  }

  return (
    <SlideOver
      open={open}
      onOpenChange={onOpenChange}
      title={task ? t('tasks.editTask') : t('tasks.addTask')}
    >
      <TaskForm
        initialValue={task}
        submitting={submitting}
        onSubmit={handleSubmit}
        onCancel={() => onOpenChange(false)}
      />
    </SlideOver>
  )
}
