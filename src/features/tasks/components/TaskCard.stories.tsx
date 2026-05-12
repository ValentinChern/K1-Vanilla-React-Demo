import type { Meta, StoryObj } from '@storybook/react'
import { DateTime } from 'luxon'
import { TaskCard, TaskCardSkeleton } from './TaskCard'
import type { Task } from '@/types'

const baseTask: Task = {
  id: 't-1',
  title: 'Migrate auth module to MSAL',
  description: 'Port the Angular MSAL provider over to msal-react.',
  status: 'in_progress',
  priority: 'high',
  assigneeId: 'u-1',
  assignee: { id: 'u-1', name: 'Alex Carter', role: 'admin', email: 'alex@example.com' },
  dueDate: DateTime.now().plus({ days: 3 }).toISO()!,
  createdAt: DateTime.now().minus({ days: 4 }).toISO()!,
  updatedAt: DateTime.now().toISO()!,
  tags: ['auth', 'frontend'],
  fileSize: 124_000,
}

const meta: Meta<typeof TaskCard> = {
  title: 'Features/TaskCard',
  component: TaskCard,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof TaskCard>

export const Default: Story = { args: { task: baseTask } }
export const Overdue: Story = {
  args: { task: { ...baseTask, dueDate: DateTime.now().minus({ days: 2 }).toISO()! } },
}
export const Completed: Story = { args: { task: { ...baseTask, status: 'done' } } }

export const Loading: Story = {
  render: () => <TaskCardSkeleton />,
}
