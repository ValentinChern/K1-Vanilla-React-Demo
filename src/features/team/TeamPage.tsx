import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Users } from 'lucide-react'
import { debounce } from 'lodash-es'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select, type SelectOption } from '@/components/ui/Select'
import { Skeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/common/EmptyState'
import { usePageView } from '@/hooks/usePageView'
import { InviteMemberDialog } from './components/InviteMemberDialog'
import { TeamMemberCard } from './components/TeamMemberCard'
import { useTeam } from './hooks/useTeam'
import type { UserRole } from '@/types'
import styles from './TeamPage.module.scss'

export function TeamPage() {
  usePageView('team')
  const { t } = useTranslation()
  const [search, setSearch] = useState('')
  const [role, setRole] = useState<UserRole | undefined>()
  const [inviteOpen, setInviteOpen] = useState(false)

  const debouncedSetSearch = useMemo(() => debounce(setSearch, 300), [])

  const { data, isLoading } = useTeam({ search, role })

  const roleOptions: SelectOption<UserRole>[] = (['admin', 'manager', 'member', 'viewer'] as const).map((r) => ({
    value: r,
    label: t(`team.roles.${r}`),
  }))

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>{t('team.title')}</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>{t('team.subtitle')}</p>
        </div>
        <Button iconStart={<Plus size={16} />} onClick={() => setInviteOpen(true)}>
          {t('team.invite')}
        </Button>
      </header>

      <div className={styles.filters}>
        <Input
          placeholder={t('team.searchPlaceholder') as string}
          onChange={(e) => debouncedSetSearch(e.target.value)}
        />
        <Select<SelectOption<UserRole>>
          isClearable
          placeholder={t('team.filterByRole') as string}
          options={roleOptions}
          value={roleOptions.find((o) => o.value === role) ?? null}
          onChange={(opt) => setRole((opt as SelectOption<UserRole> | null)?.value)}
        />
      </div>

      {isLoading ? (
        <div className={styles.grid}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} style={{ padding: 24, borderRadius: 12, background: 'var(--color-surface-raised)' }}>
              <Skeleton variant="circle" width={56} height={56} />
              <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <Skeleton width="60%" />
                <Skeleton width="40%" />
              </div>
            </div>
          ))}
        </div>
      ) : !data?.items.length ? (
        <EmptyState
          icon={<Users size={24} />}
          title={t('team.emptyTitle')}
          message={t('team.emptyMessage')}
        />
      ) : (
        <div className={styles.grid}>
          {data.items.map((m) => (
            <TeamMemberCard key={m.id} member={m} />
          ))}
        </div>
      )}

      <InviteMemberDialog open={inviteOpen} onOpenChange={setInviteOpen} />
    </div>
  )
}
