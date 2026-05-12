import { DateTime } from 'luxon'
import type { NotificationItem, ActivityFeedItem } from '@/types'

const now = DateTime.now()
const ago = (mins: number): string => now.minus({ minutes: mins }).toISO() ?? now.toISO()!

export const notificationsFixtures: NotificationItem[] = [
  {
    id: 'n-1',
    type: 'mention',
    title: 'Maya mentioned you',
    message: '@you can you take a look at the auth migration PR?',
    createdAt: ago(8),
    read: false,
    actorId: 'u-2',
  },
  {
    id: 'n-2',
    type: 'task',
    title: 'Task assigned',
    message: 'Patch CVE in axios dependency — due tomorrow',
    createdAt: ago(45),
    read: false,
    actorId: 'u-5',
  },
  {
    id: 'n-3',
    type: 'team',
    title: 'New member joined',
    message: 'Nora Gabriel joined the Operations team',
    createdAt: ago(180),
    read: false,
    actorId: 'u-8',
  },
  {
    id: 'n-4',
    type: 'system',
    title: 'Scheduled maintenance',
    message: 'Background sync paused 02:00–02:30 UTC tonight',
    createdAt: ago(60 * 6),
    read: true,
  },
  {
    id: 'n-5',
    type: 'task',
    title: 'Task completed',
    message: 'Add German translations marked done by Priya',
    createdAt: ago(60 * 26),
    read: true,
    actorId: 'u-4',
  },
  {
    id: 'n-6',
    type: 'mention',
    title: 'Jonas mentioned you',
    message: 'Approved the design tokens migration plan',
    createdAt: ago(60 * 50),
    read: true,
    actorId: 'u-3',
  },
]

export const activityFixtures: ActivityFeedItem[] = [
  {
    id: 'a-1',
    actorId: 'u-2',
    actor: { id: 'u-2', name: 'Maya Reddy' },
    message: 'closed task "Wire up notifications polling"',
    createdAt: ago(12),
  },
  {
    id: 'a-2',
    actorId: 'u-3',
    actor: { id: 'u-3', name: 'Jonas Berg' },
    message: 'opened PR for the auth migration',
    createdAt: ago(40),
  },
  {
    id: 'a-3',
    actorId: 'u-4',
    actor: { id: 'u-4', name: 'Priya Shah' },
    message: 'updated the empty state illustration',
    createdAt: ago(120),
  },
  {
    id: 'a-4',
    actorId: 'u-6',
    actor: { id: 'u-6', name: 'Sara Okafor' },
    message: 'flagged a regression on the tasks table',
    createdAt: ago(60 * 4),
  },
  {
    id: 'a-5',
    actorId: 'u-1',
    actor: { id: 'u-1', name: 'Alex Carter' },
    message: 'merged the design tokens PR',
    createdAt: ago(60 * 9),
  },
  {
    id: 'a-6',
    actorId: 'u-11',
    actor: { id: 'u-11', name: 'Lucas Almeida' },
    message: 'rotated the staging API credentials',
    createdAt: ago(60 * 22),
  },
]
