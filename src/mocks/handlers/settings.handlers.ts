import { delay, http, HttpResponse } from 'msw'
import { db } from '../db'
import type { AppSettings } from '@/types'

export const settingsHandlers = [
  http.get('/api/settings', async () => {
    await delay(250)
    return HttpResponse.json(db.settings)
  }),

  http.patch('/api/settings', async ({ request }) => {
    await delay(450)
    const patch = (await request.json()) as Partial<AppSettings>
    db.settings = {
      general: { ...db.settings.general, ...(patch.general ?? {}) },
      notifications: { ...db.settings.notifications, ...(patch.notifications ?? {}) },
      security: { ...db.settings.security, ...(patch.security ?? {}) },
    }
    return HttpResponse.json(db.settings)
  }),
]
