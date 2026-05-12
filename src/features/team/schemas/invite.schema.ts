import { z } from 'zod'

export const inviteSchema = z.object({
  email: z.string().email('Enter a valid email'),
  role: z.enum(['admin', 'manager', 'member', 'viewer']),
  message: z.string().max(280, 'Max 280 characters').optional().or(z.literal('')),
})

export type InviteFormData = z.infer<typeof inviteSchema>
