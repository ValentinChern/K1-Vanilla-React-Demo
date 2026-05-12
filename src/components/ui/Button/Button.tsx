import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/utils/cn'
import styles from './Button.module.scss'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  block?: boolean
  iconStart?: ReactNode
  iconEnd?: ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    block = false,
    iconStart,
    iconEnd,
    disabled,
    children,
    className,
    type = 'button',
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={cn(
        styles.button,
        styles[`button--${variant}`],
        size !== 'md' && styles[`button--${size}`],
        block && styles['button--block'],
        className,
      )}
      {...rest}
    >
      {loading ? <span className={styles.button__spinner} aria-hidden /> : iconStart && (
        <span className={styles.button__icon}>{iconStart}</span>
      )}
      {children}
      {!loading && iconEnd && <span className={styles.button__icon}>{iconEnd}</span>}
    </button>
  )
})
