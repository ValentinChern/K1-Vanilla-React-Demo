import { delay, http, HttpResponse } from 'msw'
import { DateTime } from 'luxon'
import { db, nextId } from '../db'
import type { Task, TaskPriority, TaskStatus } from '@/types'

const randomLatency = () => 200 + Math.floor(Math.random() * 400)

const enrich = (task: Task): Task => ({
  ...task,
  assignee: task.assigneeId ? db.team.find((m) => m.id === task.assigneeId) : undefined,
})

export const tasksHandlers = [
  http.get('/api/tasks', async ({ request }) => {
    await delay(randomLatency())
    const url = new URL(request.url)
    const search = url.searchParams.get('search')?.toLowerCase().trim()
    const statuses = url.searchParams.getAll('status') as TaskStatus[]
    const priorities = url.searchParams.getAll('priority') as TaskPriority[]
    const assigneeId = url.searchParams.get('assigneeId')

    let items = db.tasks.map(enrich)
    if (search) {
      items = items.filter((t) =>
        [t.title, t.description, ...t.tags].some((v) => v?.toLowerCase().includes(search)),
      )
    }
    if (statuses.length) items = items.filter((t) => statuses.includes(t.status))
    if (priorities.length) items = items.filter((t) => priorities.includes(t.priority))
    if (assigneeId) items = items.filter((t) => t.assigneeId === assigneeId)

    return HttpResponse.json({ items, total: items.length, page: 1, pageSize: items.length })
  }),

  http.get('/api/tasks/:id', async ({ params }) => {
    await delay(randomLatency())
    const task = db.tasks.find((t) => t.id === params.id)
    if (!task) return HttpResponse.json({ message: 'Not found' }, { status: 404 })
    return HttpResponse.json(enrich(task))
  }),

  http.post('/api/tasks', async ({ request }) => {
    await delay(randomLatency())
    const body = (await request.json()) as Partial<Task>
    const now = DateTime.now().toISO()!
    const newTask: Task = {
      id: nextId('t'),
      title: body.title ?? 'Untitled',
      description: body.description ?? '',
      status: body.status ?? 'todo',
      priority: body.priority ?? 'medium',
      assigneeId: body.assigneeId,
      dueDate: body.dueDate ?? now,
      tags: body.tags ?? [],
      createdAt: now,
      updatedAt: now,
      fileSize: body.fileSize,
      phone: body.phone,
    }
    db.tasks = [newTask, ...db.tasks]
    return HttpResponse.json(enrich(newTask), { status: 201 })
  }),

  http.patch('/api/tasks/:id', async ({ params, request }) => {
    await delay(randomLatency())
    const patch = (await request.json()) as Partial<Task>
    const idx = db.tasks.findIndex((t) => t.id === params.id)
    if (idx < 0) return HttpResponse.json({ message: 'Not found' }, { status: 404 })
    const updated: Task = {
      ...db.tasks[idx]!,
      ...patch,
      id: db.tasks[idx]!.id,
      updatedAt: DateTime.now().toISO()!,
    }
    db.tasks[idx] = updated
    return HttpResponse.json(enrich(updated))
  }),

  http.delete('/api/tasks/:id', async ({ params }) => {
    await delay(randomLatency())
    const before = db.tasks.length
    db.tasks = db.tasks.filter((t) => t.id !== params.id)
    if (db.tasks.length === before) {
      return HttpResponse.json({ message: 'Not found' }, { status: 404 })
    }
    return new HttpResponse(null, { status: 204 })
  }),

  http.post('/api/tasks/bulk-delete', async ({ request }) => {
    await delay(randomLatency())
    const { ids } = (await request.json()) as { ids: string[] }
    db.tasks = db.tasks.filter((t) => !ids.includes(t.id))
    return HttpResponse.json({ deleted: ids.length })
  }),

  http.get('/api/tasks/stats/activity', async () => {
    await delay(randomLatency())
    const days = 30
    const labels: string[] = []
    const created: number[] = []
    const completed: number[] = []
    for (let i = days - 1; i >= 0; i--) {
      const day = DateTime.now().minus({ days: i })
      labels.push(day.toFormat('LLL d'))
      created.push(2 + Math.floor(Math.random() * 8))
      completed.push(1 + Math.floor(Math.random() * 7))
    }
    return HttpResponse.json({ labels, created, completed })
  }),
]
