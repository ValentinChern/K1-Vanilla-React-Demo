import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import styles from './Badge.module.scss'

export type BadgeSeverity = 'success' | 'info' | 'warning' | 'danger' | 'neutral'

export interface BadgeProps {
  severity?: BadgeSeverity
  children: ReactNode
  dot?: boolean
  className?: string
}

export function Badge({ severity = 'neutral', children, dot = false, className }: BadgeProps) {
  return (
    <span className={cn(styles.badge, styles[`badge--${severity}`], className)}>
      {dot && <span className={styles.badge__dot} aria-hidden />}
      {children}
    </span>
  )
}
