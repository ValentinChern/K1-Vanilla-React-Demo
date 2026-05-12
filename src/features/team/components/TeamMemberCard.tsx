import * as Popover from '@radix-ui/react-popover'
import { QRCodeSVG } from 'qrcode.react'
import { useTranslation } from 'react-i18next'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import type { TeamMember } from '@/types'
import styles from './TeamMemberCard.module.scss'

interface Props {
  member: TeamMember
}

export function TeamMemberCard({ member }: Props) {
  const { t } = useTranslation()
  const profileUrl = `${window.location.origin}/team#${member.id}`

  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <Avatar name={member.name} size="lg" showStatus online={member.online} />
        <div className={styles.meta}>
          <div className={styles.name}>{member.name}</div>
          <div className={styles.role}>{member.jobTitle} · {member.department}</div>
        </div>
      </div>
      <Badge severity="info">{t(`team.roles.${member.role}`)}</Badge>
      <div className={styles.footer}>
        <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
          {t('team.activeTasks', { count: member.activeTaskCount })}
        </span>
        <Popover.Root>
          <Popover.Trigger asChild>
            <button className={styles.qrTrigger}>{t('team.showQR')}</button>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              sideOffset={8}
              style={{
                background: 'var(--color-surface-raised)',
                border: '1px solid var(--color-border)',
                borderRadius: 8,
                padding: 16,
                boxShadow: '0 12px 28px rgba(15,18,32,0.12)',
                zIndex: 1000,
                textAlign: 'center',
              }}
            >
              <QRCodeSVG value={profileUrl} size={160} />
              <div style={{ marginTop: 8, fontSize: 12, color: 'var(--color-text-muted)' }}>
                {profileUrl}
              </div>
              <Popover.Arrow style={{ fill: 'var(--color-surface-raised)' }} />
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </article>
  )
}
