import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LayoutDashboard, ListChecks, Users, Settings, type LucideIcon } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { useAuthStore } from '@/stores/auth.store'
import { useUIStore } from '@/stores/ui.store'
import { cn } from '@/utils/cn'
import styles from './Sidebar.module.scss'

interface NavConfig {
  to: string
  i18nKey: string
  icon: LucideIcon
  end?: boolean
}

const NAV: NavConfig[] = [
  { to: '/',         i18nKey: 'nav.dashboard', icon: LayoutDashboard, end: true },
  { to: '/tasks',    i18nKey: 'nav.tasks',     icon: ListChecks },
  { to: '/team',     i18nKey: 'nav.team',      icon: Users },
  { to: '/settings', i18nKey: 'nav.settings',  icon: Settings },
]

export function Sidebar() {
  const { t } = useTranslation()
  const sidebarOpen = useUIStore((s) => s.sidebarOpen)
  const setMobileNavOpen = useUIStore((s) => s.setMobileNavOpen)
  const user = useAuthStore((s) => s.user)

  return (
    <div className={cn(styles.sidebar, !sidebarOpen && styles['sidebar--collapsed'])}>
      <div className={styles.brand}>
        <div className={styles.brand__mark}>K1</div>
        {sidebarOpen && <div className={styles.brand__text}>{t('app.name')}</div>}
      </div>
      <nav className={styles.nav}>
        {NAV.map(({ to, i18nKey, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setMobileNavOpen(false)}
            className={({ isActive }) =>
              cn(styles.navItem, isActive && styles['navItem--active'])
            }
          >
            <Icon size={18} className={styles.navItem__icon} />
            {sidebarOpen && <span>{t(i18nKey)}</span>}
          </NavLink>
        ))}
      </nav>
      {user && (
        <div className={styles.footer}>
          <Avatar name={user.name} size="sm" />
          {sidebarOpen && (
            <div className={styles.footer__meta}>
              <div className={styles.footer__name}>{user.name}</div>
              <div className={styles.footer__email}>{user.email}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
