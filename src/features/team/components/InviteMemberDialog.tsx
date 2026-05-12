import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { Select, type SelectOption } from '@/components/ui/Select'
import { SlideOver } from '@/components/common/SlideOver'
import { useInviteMember } from '../hooks/useTeam'
import { inviteSchema, type InviteFormData } from '../schemas/invite.schema'
import type { UserRole } from '@/types'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function InviteMemberDialog({ open, onOpenChange }: Props) {
  const { t } = useTranslation()
  const invite = useInviteMember()

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InviteFormData>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { email: '', role: 'member', message: '' },
  })

  const roleOptions: SelectOption<UserRole>[] = (['admin', 'manager', 'member', 'viewer'] as const).map((r) => ({
    value: r,
    label: t(`team.roles.${r}`),
  }))

  return (
    <SlideOver open={open} onOpenChange={onOpenChange} title={t('team.invite')}>
      <form
        onSubmit={handleSubmit(async (values) => {
          await invite.mutateAsync(values)
          reset()
          onOpenChange(false)
        })}
        style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
        noValidate
      >
        <Input
          label={t('team.email')}
          type="email"
          required
          error={errors.email?.message}
          {...register('email')}
        />
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <div>
              <label className="text-body-sm" style={{ display: 'block', marginBottom: 4 }}>
                {t('team.role')}
              </label>
              <Select<SelectOption<UserRole>>
                options={roleOptions}
                value={roleOptions.find((o) => o.value === field.value)}
                onChange={(opt) => field.onChange((opt as SelectOption<UserRole>).value)}
              />
            </div>
          )}
        />
        <Textarea
          label={t('team.inviteMessage')}
          rows={4}
          error={errors.message?.message}
          {...register('message')}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" loading={invite.isPending}>
            {t('team.sendInvite')}
          </Button>
        </div>
      </form>
    </SlideOver>
  )
}
