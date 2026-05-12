import { cn } from '@/utils/cn'
import styles from './Spinner.module.scss'

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  label?: string
}

export function Spinner({ size = 'md', className, label = 'Loading' }: SpinnerProps) {
  return (
    <span
      className={cn(styles.spinner, styles[`spinner--${size}`], className)}
      role="status"
      aria-label={label}
    />
  )
}
