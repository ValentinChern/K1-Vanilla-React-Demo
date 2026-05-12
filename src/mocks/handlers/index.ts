import { authHandlers } from './auth.handlers'
import { tasksHandlers } from './tasks.handlers'
import { teamHandlers } from './team.handlers'
import { settingsHandlers } from './settings.handlers'
import { notificationsHandlers } from './notifications.handlers'

export const handlers = [
  ...authHandlers,
  ...tasksHandlers,
  ...teamHandlers,
  ...settingsHandlers,
  ...notificationsHandlers,
]
