import * as Switch from '@radix-ui/react-switch'
import { useTranslation } from 'react-i18next'
import { useSettings, useUpdateSettings } from '../hooks/useSettings'
import type { AppSettings } from '@/types'
import styles from '../SettingsPage.module.scss'

type Toggle = keyof AppSettings['notifications']

export function NotificationsTab() {
  const { t } = useTranslation()
  const { data } = useSettings()
  const update = useUpdateSettings()

  const handleToggle = (key: Toggle, value: boolean) => {
    if (!data) return
    update.mutate({
      notifications: { ...data.notifications, [key]: value },
    })
  }

  if (!data) return null

  const rows: { key: Toggle; title: string; hint: string }[] = [
    { key: 'emailDigest', title: t('settings.notifications.emailDigest'),    hint: t('settings.notifications.emailDigestHint') },
    { key: 'pushEnabled', title: t('settings.notifications.push'),           hint: t('settings.notifications.pushHint') },
    { key: 'mentions',    title: t('settings.notifications.mentions'),       hint: t('settings.notifications.mentionsHint') },
    { key: 'taskUpdates', title: t('settings.notifications.taskUpdates'),    hint: t('settings.notifications.taskUpdatesHint') },
  ]

  return (
    <div className={styles.card}>
      {rows.map(({ key, title, hint }) => (
        <div className={styles.toggleRow} key={key}>
          <div className={styles.toggleRow__label}>
            <span className={styles.toggleRow__title}>{title}</span>
            <span className={styles.toggleRow__hint}>{hint}</span>
          </div>
          <Switch.Root
            className={styles.switch}
            checked={data.notifications[key]}
            onCheckedChange={(v) => handleToggle(key, v)}
          >
            <Switch.Thumb className={styles.switchThumb} />
          </Switch.Root>
        </div>
      ))}
    </div>
  )
}
