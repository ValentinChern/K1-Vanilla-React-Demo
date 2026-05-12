import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { IMaskInput } from 'react-imask'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { isValidCardNumber, isValidIpRange } from '@/utils/validators'
import { useSettings, useUpdateSettings } from '../hooks/useSettings'
import styles from '../SettingsPage.module.scss'

const securitySchema = z.object({
  cardNumber: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine((v) => !v || isValidCardNumber(v), 'Invalid card number'),
  ipAllowlist: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine((v) => {
      if (!v) return true
      return v
        .split(/[\n,]/)
        .map((s) => s.trim())
        .filter(Boolean)
        .every(isValidIpRange)
    }, 'One or more entries are not valid IPs or CIDRs'),
})

type FormData = z.infer<typeof securitySchema>

export function SecurityTab() {
  const { t } = useTranslation()
  const { data } = useSettings()
  const update = useUpdateSettings()

  const { control, register, handleSubmit, reset, formState: { errors, isDirty } } = useForm<FormData>({
    resolver: zodResolver(securitySchema),
    defaultValues: { cardNumber: '', ipAllowlist: '' },
  })

  useEffect(() => {
    if (data) {
      reset({
        cardNumber: data.security.creditCardLast4 ? `**** **** **** ${data.security.creditCardLast4}` : '',
        ipAllowlist: data.security.ipAllowlist.join('\n'),
      })
    }
  }, [data, reset])

  return (
    <form
      className={styles.card}
      onSubmit={handleSubmit(async (values) => {
        if (!data) return
        const last4 = (values.cardNumber ?? '').replace(/\D/g, '').slice(-4)
        const ips = (values.ipAllowlist ?? '')
          .split(/[\n,]/)
          .map((s) => s.trim())
          .filter(Boolean)
        await update.mutateAsync({
          security: {
            ...data.security,
            creditCardLast4: last4 || undefined,
            ipAllowlist: ips,
          },
        })
      })}
      noValidate
    >
      <Controller
        control={control}
        name="cardNumber"
        render={({ field }) => (
          <div>
            <label className="text-body-sm" style={{ display: 'block', marginBottom: 4 }}>
              {t('settings.security.cardNumber')}
            </label>
            <IMaskInput
              mask="0000 0000 0000 0000"
              value={field.value ?? ''}
              onAccept={(v) => field.onChange(v)}
              placeholder="•••• •••• •••• ••••"
              style={{
                width: '100%',
                height: 36,
                padding: '0 16px',
                borderRadius: 8,
                border: '1px solid var(--color-border-strong)',
                background: 'var(--color-surface-raised)',
                color: 'var(--color-text)',
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: 14,
              }}
            />
            {errors.cardNumber?.message && (
              <span style={{ color: 'var(--color-danger)', fontSize: 12 }}>
                {errors.cardNumber.message}
              </span>
            )}
          </div>
        )}
      />
      <div>
        <label className="text-body-sm" style={{ display: 'block', marginBottom: 4 }}>
          {t('settings.security.ipAllowlist')}
        </label>
        <textarea
          rows={4}
          placeholder="10.0.0.0/8&#10;192.168.1.0/24"
          style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: 8,
            border: '1px solid var(--color-border-strong)',
            background: 'var(--color-surface-raised)',
            color: 'var(--color-text)',
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: 13,
            resize: 'vertical',
          }}
          {...register('ipAllowlist')}
        />
        {errors.ipAllowlist?.message && (
          <span style={{ color: 'var(--color-danger)', fontSize: 12 }}>
            {errors.ipAllowlist.message}
          </span>
        )}
      </div>
      <Input
        label={t('settings.security.twoFactor')}
        value={data?.security.twoFactorEnabled ? t('settings.security.enabled') : t('settings.security.disabled')}
        readOnly
      />
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button type="submit" disabled={!isDirty} loading={update.isPending}>
          {t('common.save')}
        </Button>
      </div>
    </form>
  )
}
