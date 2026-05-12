import { tasksFixtures } from './fixtures/tasks.fixtures'
import { teamFixtures } from './fixtures/team.fixtures'
import { notificationsFixtures, activityFixtures } from './fixtures/notifications.fixtures'
import { settingsFixture } from './fixtures/settings.fixtures'
import type { AppSettings, NotificationItem, Task, TeamMember, ActivityFeedItem } from '@/types'

// In-memory "DB" so the MSW handlers can mutate state across requests.
export const db = {
  tasks: [...tasksFixtures] as Task[],
  team: [...teamFixtures] as TeamMember[],
  notifications: [...notificationsFixtures] as NotificationItem[],
  activity: [...activityFixtures] as ActivityFeedItem[],
  settings: structuredClone(settingsFixture) as AppSettings,
}

let _id = 1000
export const nextId = (prefix: string): string => `${prefix}-${++_id}`
