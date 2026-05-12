import * as Tabs from '@radix-ui/react-tabs'
import { useTranslation } from 'react-i18next'
import { usePageView } from '@/hooks/usePageView'
import { GeneralTab } from './tabs/GeneralTab'
import { NotificationsTab } from './tabs/NotificationsTab'
import { SecurityTab } from './tabs/SecurityTab'
import { DangerZoneTab } from './tabs/DangerZoneTab'
import styles from './SettingsPage.module.scss'

export function SettingsPage() {
  usePageView('settings')
  const { t } = useTranslation()
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{t('settings.title')}</h1>
      <Tabs.Root defaultValue="general">
        <Tabs.List className={styles.tabsList}>
          <Tabs.Trigger value="general" className={styles.tabsTrigger}>{t('settings.tabs.general')}</Tabs.Trigger>
          <Tabs.Trigger value="notifications" className={styles.tabsTrigger}>{t('settings.tabs.notifications')}</Tabs.Trigger>
          <Tabs.Trigger value="security" className={styles.tabsTrigger}>{t('settings.tabs.security')}</Tabs.Trigger>
          <Tabs.Trigger value="danger" className={styles.tabsTrigger}>{t('settings.tabs.danger')}</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="general" className={styles.tabContent}><GeneralTab /></Tabs.Content>
        <Tabs.Content value="notifications" className={styles.tabContent}><NotificationsTab /></Tabs.Content>
        <Tabs.Content value="security" className={styles.tabContent}><SecurityTab /></Tabs.Content>
        <Tabs.Content value="danger" className={styles.tabContent}><DangerZoneTab /></Tabs.Content>
      </Tabs.Root>
    </div>
  )
}
