import { z } from 'zod'
import { DateTime } from 'luxon'

export const taskStatusSchema = z.enum(['todo', 'in_progress', 'done', 'cancelled'])
export const taskPrioritySchema = z.enum(['low', 'medium', 'high', 'critical'])

export const taskFormSchema = z.object({
  title: z.string().min(3, 'Min 3 characters').max(100, 'Max 100 characters'),
  description: z.string().max(500, 'Max 500 characters').optional().or(z.literal('')),
  status: taskStatusSchema,
  priority: taskPrioritySchema,
  assigneeId: z.string().optional(),
  dueDate: z
    .string()
    .min(1, 'Required')
    .refine((d) => DateTime.fromISO(d).isValid, 'Invalid date'),
  tags: z.array(z.string()).default([]),
  phone: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine(
      (v) => !v || v.replace(/\D/g, '').length >= 7,
      'Phone must include at least 7 digits',
    ),
})

export type TaskFormData = z.infer<typeof taskFormSchema>

export const taskFormDefaults: TaskFormData = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  assigneeId: undefined,
  dueDate: DateTime.now().plus({ days: 3 }).toISO() ?? new Date().toISOString(),
  tags: [],
  phone: '',
}
