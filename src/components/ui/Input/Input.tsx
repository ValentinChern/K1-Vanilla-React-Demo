import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'
import styles from './Input.module.scss'

interface FieldShellProps {
  label?: ReactNode
  hint?: ReactNode
  error?: ReactNode
  required?: boolean
  id: string
  children: (controlId: string, describedBy: string | undefined) => ReactNode
}

function FieldShell({ label, hint, error, required, id, children }: FieldShellProps) {
  const describedById = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={id} className={styles.field__label}>
          {label}
          {required && <span className={styles.field__required}>*</span>}
        </label>
      )}
      {children(id, describedById)}
      {error ? (
        <span id={`${id}-error`} className={styles.field__error} role="alert">
          {error}
        </span>
      ) : hint ? (
        <span id={`${id}-hint`} className={styles.field__hint}>
          {hint}
        </span>
      ) : null}
    </div>
  )
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: ReactNode
  hint?: ReactNode
  error?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, required, className, id, ...rest },
  ref,
) {
  const fallbackId = useId()
  const fieldId = id ?? fallbackId
  return (
    <FieldShell label={label} hint={hint} error={error} required={required} id={fieldId}>
      {(controlId, describedBy) => (
        <input
          ref={ref}
          id={controlId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          required={required}
          className={cn(styles.input, error && styles['input--error'], className)}
          {...rest}
        />
      )}
    </FieldShell>
  )
})

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode
  hint?: ReactNode
  error?: ReactNode
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, required, className, id, ...rest },
  ref,
) {
  const fallbackId = useId()
  const fieldId = id ?? fallbackId
  return (
    <FieldShell label={label} hint={hint} error={error} required={required} id={fieldId}>
      {(controlId, describedBy) => (
        <textarea
          ref={ref}
          id={controlId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          required={required}
          className={cn(styles.textarea, error && styles['input--error'], className)}
          {...rest}
        />
      )}
    </FieldShell>
  )
})
