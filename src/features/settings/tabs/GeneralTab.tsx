import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select, type SelectOption } from '@/components/ui/Select'
import { setLanguage } from '@/lib/i18n'
import { useSettings, useUpdateSettings } from '../hooks/useSettings'
import styles from '../SettingsPage.module.scss'

const generalSchema = z.object({
  displayName: z.string().min(2, 'Min 2 characters'),
  email: z.string().email('Invalid email'),
  language: z.enum(['en', 'de']),
})

type FormData = z.infer<typeof generalSchema>

export function GeneralTab() {
  const { t } = useTranslation()
  const { data } = useSettings()
  const update = useUpdateSettings()
  const { register, control, handleSubmit, reset, formState: { errors, isDirty } } = useForm<FormData>({
    resolver: zodResolver(generalSchema),
    defaultValues: { displayName: '', email: '', language: 'en' },
  })

  useEffect(() => {
    if (data) reset({ ...data.general })
  }, [data, reset])

  const langOptions: SelectOption<'en' | 'de'>[] = [
    { value: 'en', label: t('settings.general.languages.en') },
    { value: 'de', label: t('settings.general.languages.de') },
  ]

  return (
    <form
      className={styles.card}
      onSubmit={handleSubmit(async (values) => {
        await update.mutateAsync({ general: { ...data!.general, ...values } })
        setLanguage(values.language)
      })}
      noValidate
    >
      <Input label={t('settings.general.displayName')} required error={errors.displayName?.message} {...register('displayName')} />
      <Input label={t('settings.general.email')} type="email" required error={errors.email?.message} {...register('email')} />
      <Controller
        control={control}
        name="language"
        render={({ field }) => (
          <div>
            <label className="text-body-sm" style={{ display: 'block', marginBottom: 4 }}>
              {t('settings.general.language')}
            </label>
            <Select<SelectOption<'en' | 'de'>>
              options={langOptions}
              value={langOptions.find((o) => o.value === field.value)}
              onChange={(opt) => field.onChange((opt as SelectOption<'en' | 'de'>).value)}
            />
          </div>
        )}
      />
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button type="submit" disabled={!isDirty} loading={update.isPending}>
          {t('common.save')}
        </Button>
      </div>
    </form>
  )
}
