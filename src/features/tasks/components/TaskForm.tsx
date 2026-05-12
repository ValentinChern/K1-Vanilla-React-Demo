import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { IMaskInput } from 'react-imask'
import { useTranslation } from 'react-i18next'
import { useCopyToClipboard } from 'usehooks-ts'
import { Copy } from 'lucide-react'
import { DateTime } from 'luxon'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { Select, type SelectOption } from '@/components/ui/Select'
import { useTeam } from '@/features/team/hooks/useTeam'
import {
  taskFormSchema,
  taskFormDefaults,
  type TaskFormData,
} from '../schemas/task.schema'
import { TASK_PRIORITY_VALUES, TASK_STATUS_VALUES } from '../statusMaps'
import type { Task } from '@/types'
import styles from './TaskForm.module.scss'

interface Props {
  initialValue?: Task
  submitting?: boolean
  onSubmit: (values: TaskFormData) => void
  onCancel: () => void
}

const TAG_OPTIONS: SelectOption[] = [
  'frontend', 'backend', 'auth', 'design', 'a11y', 'perf', 'i18n', 'tech-debt', 'security', 'docs',
].map((t) => ({ value: t, label: t }))

export function TaskForm({ initialValue, submitting, onSubmit, onCancel }: Props) {
  const { t } = useTranslation()
  const { data: teamData } = useTeam()
  const [, copy] = useCopyToClipboard()

  const assigneeOptions: SelectOption[] =
    teamData?.items.map((m) => ({ value: m.id, label: m.name })) ?? []

  const statusOptions: SelectOption[] = TASK_STATUS_VALUES.map((s) => ({
    value: s,
    label: t(`tasks.status.${s}`),
  }))
  const priorityOptions = TASK_PRIORITY_VALUES.map((p) => ({
    value: p,
    label: t(`tasks.priority.${p}`),
  }))

  const defaults: TaskFormData = initialValue
    ? {
        title: initialValue.title,
        description: initialValue.description ?? '',
        status: initialValue.status,
        priority: initialValue.priority,
        assigneeId: initialValue.assigneeId,
        dueDate: initialValue.dueDate,
        tags: initialValue.tags,
        phone: initialValue.phone ?? '',
      }
    : taskFormDefaults

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: defaults,
  })

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <Input
        label={t('tasks.form.title')}
        required
        error={errors.title?.message}
        {...register('title')}
      />

      <Textarea
        label={t('tasks.form.description')}
        rows={4}
        error={errors.description?.message}
        {...register('description')}
      />

      <div className={styles.grid}>
        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <div>
              <label className="text-body-sm" style={{ display: 'block', marginBottom: 4 }}>
                {t('tasks.form.status')}
              </label>
              <Select<SelectOption>
                options={statusOptions}
                value={statusOptions.find((o) => o.value === field.value)}
                onChange={(opt) => field.onChange((opt as SelectOption)?.value)}
              />
            </div>
          )}
        />
        <Controller
          control={control}
          name="assigneeId"
          render={({ field }) => (
            <div>
              <label className="text-body-sm" style={{ display: 'block', marginBottom: 4 }}>
                {t('tasks.form.assignee')}
              </label>
              <Select<SelectOption>
                options={assigneeOptions}
                value={assigneeOptions.find((o) => o.value === field.value)}
                onChange={(opt) => field.onChange((opt as SelectOption | null)?.value)}
                isClearable
              />
            </div>
          )}
        />
      </div>

      <Controller
        control={control}
        name="priority"
        render={({ field }) => (
          <div>
            <label className="text-body-sm" style={{ display: 'block', marginBottom: 4 }}>
              {t('tasks.form.priority')}
            </label>
            <div className={styles.radioGroup} role="radiogroup">
              {priorityOptions.map((opt) => (
                <label
                  key={opt.value}
                  className={[
                    styles.radioOption,
                    field.value === opt.value && styles['radioOption--checked'],
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <input
                    type="radio"
                    value={opt.value}
                    checked={field.value === opt.value}
                    onChange={() => field.onChange(opt.value)}
                    style={{ display: 'none' }}
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>
        )}
      />

      <Controller
        control={control}
        name="dueDate"
        render={({ field }) => (
          <Input
            label={t('tasks.form.dueDate')}
            type="date"
            required
            value={DateTime.fromISO(field.value).toISODate() ?? ''}
            onChange={(e) => {
              const iso = DateTime.fromISO(e.target.value).toISO()
              field.onChange(iso ?? e.target.value)
            }}
            error={errors.dueDate?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="tags"
        render={({ field }) => (
          <div>
            <label className="text-body-sm" style={{ display: 'block', marginBottom: 4 }}>
              {t('tasks.form.tags')}
            </label>
            <Select<SelectOption, true>
              isMulti
              creatable
              options={TAG_OPTIONS}
              value={field.value.map((v) => ({ value: v, label: v }))}
              onChange={(opts) => field.onChange((opts as SelectOption[]).map((o) => o.value))}
            />
          </div>
        )}
      />

      <Controller
        control={control}
        name="phone"
        render={({ field }) => (
          <div>
            <label className="text-body-sm" style={{ display: 'block', marginBottom: 4 }}>
              {t('tasks.form.phone')}
            </label>
            <IMaskInput
              mask="+1 (000) 000-0000"
              value={field.value ?? ''}
              onAccept={(value) => field.onChange(value)}
              placeholder="+1 (___) ___-____"
              className="rs-mask-input"
              style={{
                width: '100%',
                height: 36,
                padding: '0 16px',
                borderRadius: 8,
                border: '1px solid var(--color-border-strong)',
                background: 'var(--color-surface-raised)',
                color: 'var(--color-text)',
                fontSize: 14,
              }}
            />
            {errors.phone?.message && (
              <span style={{ color: 'var(--color-danger)', fontSize: 12 }}>
                {errors.phone.message}
              </span>
            )}
          </div>
        )}
      />

      {initialValue?.id && (
        <div className={styles.copyId}>
          <span>ID: {initialValue.id}</span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            iconStart={<Copy size={14} />}
            onClick={async () => {
              await copy(initialValue.id)
              toast.success(t('tasks.form.idCopied'))
            }}
          >
            {t('common.copy')}
          </Button>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          {t('common.cancel')}
        </Button>
        <Button type="submit" loading={submitting}>
          {initialValue ? t('common.save') : t('common.create')}
        </Button>
      </div>
    </form>
  )
}
