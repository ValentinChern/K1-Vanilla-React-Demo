import { Bell, Menu, Moon, Search, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useMediaQuery } from 'usehooks-ts'
import { NotificationsPanel } from '@/features/notifications'
import { useThemeStore } from '@/stores/theme.store'
import { useUIStore } from '@/stores/ui.store'
import styles from './Header.module.scss'

export function Header() {
  const { t } = useTranslation()
  const isMobile = useMediaQuery('(max-width: 1023px)')
  const toggleSidebar = useUIStore((s) => s.toggleSidebar)
  const setMobileNavOpen = useUIStore((s) => s.setMobileNavOpen)
  const mobileNavOpen = useUIStore((s) => s.mobileNavOpen)
  const openModal = useUIStore((s) => s.openModal)
  const notificationCount = useUIStore((s) => s.notificationCount)
  const { mode, toggleTheme } = useThemeStore()

  const handleMenu = () => {
    if (isMobile) setMobileNavOpen(!mobileNavOpen)
    else toggleSidebar()
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.left}>
          <button className={styles.menuBtn} aria-label={t('header.toggleMenu')} onClick={handleMenu}>
            <Menu size={20} />
          </button>
          <label className={styles.search}>
            <Search size={16} aria-hidden />
            <input type="search" placeholder={t('header.search') as string} aria-label={t('header.search')} />
          </label>
        </div>
        <div className={styles.right}>
          <button
            className={styles.iconBtn}
            aria-label={t('header.theme')}
            onClick={toggleTheme}
          >
            {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className={styles.iconBtn}
            aria-label={t('header.notifications')}
            onClick={() => openModal('notifications')}
          >
            <Bell size={18} />
            {notificationCount > 0 && (
              <span className={styles.iconBtn__badge}>{notificationCount}</span>
            )}
          </button>
        </div>
      </header>
      <NotificationsPanel />
    </>
  )
}
