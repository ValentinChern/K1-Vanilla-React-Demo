import { delay, http, HttpResponse } from 'msw'
import { db } from '../db'

export const notificationsHandlers = [
  http.get('/api/notifications', async () => {
    await delay(300)
    return HttpResponse.json({
      items: db.notifications,
      unreadCount: db.notifications.filter((n) => !n.read).length,
    })
  }),

  http.get('/api/notifications/activity', async () => {
    await delay(300)
    return HttpResponse.json({ items: db.activity })
  }),

  http.post('/api/notifications/:id/read', async ({ params }) => {
    await delay(150)
    const n = db.notifications.find((n) => n.id === params.id)
    if (!n) return HttpResponse.json({ message: 'Not found' }, { status: 404 })
    n.read = true
    return HttpResponse.json(n)
  }),

  http.post('/api/notifications/read-all', async () => {
    await delay(250)
    db.notifications = db.notifications.map((n) => ({ ...n, read: true }))
    return HttpResponse.json({ count: db.notifications.length })
  }),
]
