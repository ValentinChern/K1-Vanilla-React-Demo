import { DateTime } from 'luxon'
import type { Task, TaskPriority, TaskStatus } from '@/types'

const now = DateTime.now()
const iso = (offsetDays: number): string => now.plus({ days: offsetDays }).toISO() ?? now.toISO()!

const titles = [
  'Migrate auth module to MSAL',
  'Audit dashboard performance',
  'Add German translations',
  'Refactor task table filters',
  'Wire up notifications polling',
  'Design empty state illustration',
  'Patch CVE in axios dependency',
  'Update settings privacy copy',
  'Implement column resizing',
  'Polish theme switcher animation',
  'Add unit tests for date utils',
  'Sync calendar with assignees',
  'Fix sidebar collapse on mobile',
  'Export tasks to CSV',
  'Onboard new design tokens',
  'Hook up Storybook a11y addon',
  'Reduce bundle size of charts',
  'Add Clarity heatmap to dashboard',
  'Revisit role-based access matrix',
  'Replace legacy date picker',
  'Move team invites behind feature flag',
  'Surface server error in toast',
  'Lazy-load the settings route',
  'Add IP allowlist UI',
  'Wire credit card Luhn validation',
]

const statuses: TaskStatus[] = ['todo', 'in_progress', 'done', 'cancelled']
const priorities: TaskPriority[] = ['low', 'medium', 'high', 'critical']

const tagsPool = [
  'frontend',
  'backend',
  'auth',
  'design',
  'a11y',
  'perf',
  'i18n',
  'tech-debt',
  'security',
  'docs',
]

const assigneeIds = ['u-1', 'u-2', 'u-3', 'u-4', 'u-5', 'u-6', 'u-7', 'u-9', 'u-11', 'u-12']

const pick = <T>(arr: T[], i: number): T => arr[i % arr.length] as T

export const tasksFixtures: Task[] = titles.map((title, i) => {
  const offset = (i % 7) - 3 + Math.floor(i / 5)
  const status = pick(statuses, i + 1)
  const priority = pick(priorities, i)
  const tags = [pick(tagsPool, i), pick(tagsPool, i + 3)].filter((v, idx, arr) => arr.indexOf(v) === idx)
  return {
    id: `t-${i + 1}`,
    title,
    description: `Detailed scope for "${title}". Owner is responsible for design review, implementation, and rollout.`,
    status,
    priority,
    assigneeId: pick(assigneeIds, i),
    dueDate: iso(offset),
    createdAt: iso(-30 + i),
    updatedAt: iso(-i % 10),
    tags,
    fileSize: 12_000 + i * 28_750,
    phone: '+1 (555) 010-' + String(1000 + i).slice(-4),
  }
})
