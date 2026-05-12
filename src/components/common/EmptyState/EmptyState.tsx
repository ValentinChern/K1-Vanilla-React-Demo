import type { ReactNode } from 'react'
import { Inbox } from 'lucide-react'
import styles from './EmptyState.module.scss'

export interface EmptyStateProps {
  icon?: ReactNode
  title: ReactNode
  message?: ReactNode
  action?: ReactNode
}

export function EmptyState({ icon, title, message, action }: EmptyStateProps) {
  return (
    <div className={styles.emptyState} role="status">
      <div className={styles.emptyState__icon}>{icon ?? <Inbox size={24} />}</div>
      <h3 className={styles.emptyState__title}>{title}</h3>
      {message && <p className={styles.emptyState__message}>{message}</p>}
      {action && <div className={styles.emptyState__cta}>{action}</div>}
    </div>
  )
}
