import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Bell, CheckCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Select, type SelectOption } from '@/components/ui/Select'
import { Skeleton } from '@/components/ui/Skeleton'
import { SlideOver } from '@/components/common/SlideOver'
import { EmptyState } from '@/components/common/EmptyState'
import { groupByDay, formatDate, formatRelative } from '@/utils/formatDate'
import { useUIStore } from '@/stores/ui.store'
import { useMarkAllRead, useMarkRead, useNotifications } from './hooks/useNotifications'
import { cn } from '@/utils/cn'
import type { NotificationItem } from '@/types'
import styles from './NotificationsPanel.module.scss'

const TYPE_FILTERS: SelectOption<NotificationItem['type'] | 'all'>[] = [
  { value: 'all',     label: 'All' },
  { value: 'mention', label: 'Mentions' },
  { value: 'task',    label: 'Tasks' },
  { value: 'team',    label: 'Team' },
  { value: 'system',  label: 'System' },
]

export function NotificationsPanel() {
  const { t } = useTranslation()
  const activeModal = useUIStore((s) => s.activeModal)
  const closeModal = useUIStore((s) => s.closeModal)
  const [typeFilter, setTypeFilter] = useState<NotificationItem['type'] | 'all'>('all')

  const { data, isLoading } = useNotifications()
  const markRead = useMarkRead()
  const markAllRead = useMarkAllRead()

  const filtered = useMemo(() => {
    const items = data?.items ?? []
    if (typeFilter === 'all') return items
    return items.filter((n) => n.type === typeFilter)
  }, [data?.items, typeFilter])

  const grouped = useMemo(() => groupByDay(filtered, (n) => n.createdAt), [filtered])

  return (
    <SlideOver
      open={activeModal === 'notifications'}
      onOpenChange={(open) => !open && closeModal()}
      title={t('notifications.title')}
    >
      <div className={styles.toolbar}>
        <div style={{ width: 160 }}>
          <Select<SelectOption<NotificationItem['type'] | 'all'>>
            options={TYPE_FILTERS}
            value={TYPE_FILTERS.find((o) => o.value === typeFilter)}
            onChange={(opt) => setTypeFilter((opt as SelectOption<NotificationItem['type'] | 'all'>).value)}
          />
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconStart={<CheckCheck size={14} />}
          onClick={() => markAllRead.mutate()}
        >
          {t('notifications.markAllRead')}
        </Button>
      </div>

      {isLoading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} height={56} />
          ))}
        </div>
      ) : !filtered.length ? (
        <EmptyState icon={<Bell size={24} />} title={t('notifications.emptyTitle')} message={t('notifications.emptyMessage')} />
      ) : (
        <div className={styles.list}>
          {Array.from(grouped.entries()).map(([day, items]) => (
            <section key={day} className={styles.group}>
              <header className={styles.groupLabel}>{formatDate(day, 'cccc, LLL dd')}</header>
              {items.map((n) => (
                <article
                  key={n.id}
                  className={cn(styles.item, !n.read && styles['item--unread'])}
                  onClick={() => !n.read && markRead.mutate(n.id)}
                >
                  <Bell size={18} />
                  <div>
                    <div className={styles.title}>{n.title}</div>
                    <div className={styles.message}>{n.message}</div>
                  </div>
                  <span className={styles.time}>{formatRelative(n.createdAt)}</span>
                </article>
              ))}
            </section>
          ))}
        </div>
      )}
    </SlideOver>
  )
}
