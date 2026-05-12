import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { useMediaQuery } from 'usehooks-ts'
import { Sidebar } from '../Sidebar'
import { Header } from '../Header'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { Spinner } from '@/components/ui/Spinner'
import { useUIStore } from '@/stores/ui.store'
import { cn } from '@/utils/cn'
import styles from './AppLayout.module.scss'

export function AppLayout() {
  const isMobile = useMediaQuery('(max-width: 1023px)')
  const mobileNavOpen = useUIStore((s) => s.mobileNavOpen)
  const setMobileNavOpen = useUIStore((s) => s.setMobileNavOpen)

  return (
    <div className={cn(styles.layout, isMobile && styles['layout--mobile'])}>
      <aside className={cn(styles.sidebar, isMobile && mobileNavOpen && styles['sidebar--open'])}>
        <Sidebar />
      </aside>
      {isMobile && mobileNavOpen && (
        <div className={styles.backdrop} onClick={() => setMobileNavOpen(false)} />
      )}
      <div className={styles.header}>
        <Header />
      </div>
      <main className={styles.main}>
        <ErrorBoundary>
          <Suspense fallback={<Spinner size="lg" />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  )
}
