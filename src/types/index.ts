export type ID = string

export type Severity = 'success' | 'info' | 'warning' | 'danger'

export interface User {
  id: ID
  name: string
  email: string
  role: UserRole
  avatarUrl?: string
  online?: boolean
}

export type UserRole = 'admin' | 'manager' | 'member' | 'viewer'

export type TaskStatus = 'todo' | 'in_progress' | 'done' | 'cancelled'
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical'

export interface Task {
  id: ID
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  assigneeId?: ID
  assignee?: User
  dueDate: string
  createdAt: string
  updatedAt: string
  tags: string[]
  fileSize?: number
  phone?: string
}

export interface TaskFilters {
  search?: string
  status?: TaskStatus[]
  priority?: TaskPriority[]
  assigneeId?: ID
  tags?: string[]
}

export interface TeamMember extends User {
  jobTitle: string
  department: string
  joinedAt: string
  activeTaskCount: number
}

export interface NotificationItem {
  id: ID
  type: 'task' | 'mention' | 'system' | 'team'
  title: string
  message: string
  createdAt: string
  read: boolean
  actorId?: ID
}

export interface AppSettings {
  general: {
    displayName: string
    email: string
    language: 'en' | 'de'
    avatarUrl?: string
  }
  notifications: {
    emailDigest: boolean
    pushEnabled: boolean
    mentions: boolean
    taskUpdates: boolean
  }
  security: {
    creditCardLast4?: string
    ipAllowlist: string[]
    twoFactorEnabled: boolean
  }
}

export interface ActivityFeedItem {
  id: ID
  actorId: ID
  actor: Pick<User, 'id' | 'name' | 'avatarUrl'>
  message: string
  createdAt: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}
