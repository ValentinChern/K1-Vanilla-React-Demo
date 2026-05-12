import { cn } from '@/utils/cn'
import { initialsFromName } from '@/utils/validators'
import styles from './Avatar.module.scss'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg'

export interface AvatarProps {
  name: string
  src?: string
  size?: AvatarSize
  online?: boolean
  showStatus?: boolean
  className?: string
}

const COLOR_PALETTE = [
  '#5b5fc7', '#16a34a', '#dc2626', '#2563eb', '#eab308', '#ec4899', '#0891b2', '#7c3aed',
]

const hashColor = (str: string): string => {
  let hash = 0
  for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) | 0
  const idx = Math.abs(hash) % COLOR_PALETTE.length
  return COLOR_PALETTE[idx]!
}

export function Avatar({
  name,
  src,
  size = 'md',
  online,
  showStatus = false,
  className,
}: AvatarProps) {
  const initials = initialsFromName(name)
  const bg = hashColor(name)
  return (
    <span
      className={cn(styles.avatar, styles[`avatar--${size}`], className)}
      style={src ? undefined : { background: bg, color: '#fff' }}
      aria-label={name}
    >
      {src ? <img src={src} alt={name} className={styles.avatar__img} /> : initials}
      {showStatus && (
        <span
          className={cn(styles.avatar__dot, !online && styles['avatar__dot--offline'])}
          aria-hidden
        />
      )}
    </span>
  )
}
