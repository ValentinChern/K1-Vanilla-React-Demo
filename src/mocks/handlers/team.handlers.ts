import { delay, http, HttpResponse } from 'msw'
import { db, nextId } from '../db'
import type { TeamMember, UserRole } from '@/types'

interface InviteBody {
  email: string
  role: UserRole
  message?: string
}

export const teamHandlers = [
  http.get('/api/team', async ({ request }) => {
    await delay(300)
    const url = new URL(request.url)
    const search = url.searchParams.get('search')?.toLowerCase().trim()
    const role = url.searchParams.get('role') as UserRole | null

    let items = db.team
    if (search) {
      items = items.filter((m) =>
        [m.name, m.email, m.jobTitle, m.department].some((v) => v.toLowerCase().includes(search)),
      )
    }
    if (role) items = items.filter((m) => m.role === role)

    return HttpResponse.json({ items, total: items.length })
  }),

  http.post('/api/team/invite', async ({ request }) => {
    await delay(500)
    const body = (await request.json()) as InviteBody
    const newMember: TeamMember = {
      id: nextId('u'),
      name: body.email.split('@')[0] ?? 'New Member',
      email: body.email,
      role: body.role,
      jobTitle: 'Pending',
      department: 'Pending',
      joinedAt: new Date().toISOString(),
      activeTaskCount: 0,
      online: false,
    }
    db.team = [...db.team, newMember]
    return HttpResponse.json(newMember, { status: 201 })
  }),
]
