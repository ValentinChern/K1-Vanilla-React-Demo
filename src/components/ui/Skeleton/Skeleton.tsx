import { cn } from '@/utils/cn'
import styles from './Skeleton.module.scss'

export interface SkeletonProps {
  variant?: 'text' | 'block' | 'circle'
  width?: number | string
  height?: number | string
  className?: string
  count?: number
}

const toCSSDim = (value: number | string | undefined): string | undefined =>
  typeof value === 'number' ? `${value}px` : value

export function Skeleton({
  variant = 'text',
  width,
  height,
  className,
  count = 1,
}: SkeletonProps) {
  const style = { width: toCSSDim(width), height: toCSSDim(height) }
  if (count === 1) {
    return <span className={cn(styles.skeleton, styles[`skeleton--${variant}`], className)} style={style} />
  }
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className={cn(styles.skeleton, styles[`skeleton--${variant}`], className)}
          style={style}
        />
      ))}
    </>
  )
}
