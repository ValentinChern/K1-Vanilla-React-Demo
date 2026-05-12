import { delay, http, HttpResponse } from 'msw'
import { db } from '../db'

interface LoginBody {
  email: string
  password: string
}

export const authHandlers = [
  http.post('/api/auth/login', async ({ request }) => {
    await delay(400)
    const body = (await request.json()) as LoginBody
    if (!body?.email) {
      return HttpResponse.json({ message: 'Email is required' }, { status: 400 })
    }
    const user = db.team[0]!
    return HttpResponse.json({
      token: 'demo-jwt-' + Math.random().toString(36).slice(2),
      user: {
        id: user.id,
        name: user.name,
        email: body.email,
        role: user.role,
      },
    })
  }),

  http.post('/api/auth/logout', async () => {
    await delay(200)
    return new HttpResponse(null, { status: 204 })
  }),
]
