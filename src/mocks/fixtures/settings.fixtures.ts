import type { AppSettings } from '@/types'

export const settingsFixture: AppSettings = {
  general: {
    displayName: 'Demo User',
    email: 'demo.user@example.com',
    language: 'en',
  },
  notifications: {
    emailDigest: true,
    pushEnabled: false,
    mentions: true,
    taskUpdates: true,
  },
  security: {
    creditCardLast4: undefined,
    ipAllowlist: ['10.0.0.0/8', '192.168.1.0/24'],
    twoFactorEnabled: false,
  },
}
