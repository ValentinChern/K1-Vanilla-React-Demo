import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import styles from '../SettingsPage.module.scss'

export function DangerZoneTab() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <div className={styles.dangerCard}>
      <h3 style={{ fontWeight: 700 }}>{t('settings.danger.title')}</h3>
      <p style={{ color: 'inherit' }}>{t('settings.danger.body')}</p>
      <div>
        <Button variant="danger" onClick={() => setOpen(true)}>
          {t('settings.danger.delete')}
        </Button>
      </div>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={t('settings.danger.confirmTitle')}
        description={t('settings.danger.confirmBody')}
        confirmLabel={t('settings.danger.delete')}
        destructive
        typedConfirmation="DELETE"
        onConfirm={async () => {
          await new Promise((r) => setTimeout(r, 500))
          toast.success(t('settings.danger.deletedToast'))
        }}
      />
    </div>
  )
}
