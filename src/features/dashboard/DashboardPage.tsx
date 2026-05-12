import { useMemo, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { useTranslation } from 'react-i18next'
import { Plus } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { Skeleton } from '@/components/ui/Skeleton'
import { formatRelative } from '@/utils/formatDate'
import { usePageView } from '@/hooks/usePageView'
import { TaskFormSlideOver } from '@/features/tasks/components/TaskFormSlideOver'
import { useTasks, useTaskActivity } from '@/features/tasks/hooks/useTasks'
import { useTeam } from '@/features/team/hooks/useTeam'
import { useActivityFeed } from '@/features/notifications/hooks/useNotifications'
import { isOverdue } from '@/utils/formatDate'
import styles from './DashboardPage.module.scss'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

export function DashboardPage() {
  usePageView('dashboard')
  const { t } = useTranslation()
  const [quickAddOpen, setQuickAddOpen] = useState(false)

  const tasks = useTasks()
  const team = useTeam()
  const activity = useActivityFeed()
  const activityStats = useTaskActivity()

  const stats = useMemo(() => {
    const items = tasks.data?.items ?? []
    const total = items.length
    const done = items.filter((t) => t.status === 'done').length
    const overdue = items.filter(
      (t) => t.status !== 'done' && t.status !== 'cancelled' && isOverdue(t.dueDate),
    ).length
    const completedPct = total ? Math.round((done / total) * 100) : 0
    return { total, completedPct, overdue, members: team.data?.items.length ?? 0 }
  }, [tasks.data, team.data])

  const chartData = useMemo(() => {
    const d = activityStats.data
    if (!d) return null
    return {
      labels: d.labels,
      datasets: [
        {
          label: t('dashboard.created'),
          data: d.created,
          borderColor: '#5b5fc7',
          backgroundColor: 'rgba(91,95,199,0.18)',
          tension: 0.35,
          fill: true,
        },
        {
          label: t('dashboard.completed'),
          data: d.completed,
          borderColor: '#16a34a',
          backgroundColor: 'rgba(22,163,74,0.12)',
          tension: 0.35,
          fill: true,
        },
      ],
    }
  }, [activityStats.data, t])

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{t('dashboard.title')}</h1>

      <section className={styles.stats}>
        <StatCard label={t('dashboard.totalTasks')} value={tasks.isLoading ? null : stats.total} />
        <StatCard label={t('dashboard.completedPct')} value={tasks.isLoading ? null : `${stats.completedPct}%`} />
        <StatCard label={t('dashboard.overdue')} value={tasks.isLoading ? null : stats.overdue} />
        <StatCard label={t('dashboard.teamMembers')} value={team.isLoading ? null : stats.members} />
      </section>

      <div className={styles.row}>
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>{t('dashboard.activityChart')}</h2>
          {chartData ? (
            <div style={{ height: 280 }}>
              <Line
                data={chartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { position: 'bottom' } },
                  scales: { y: { beginAtZero: true } },
                }}
              />
            </div>
          ) : (
            <Skeleton height={280} />
          )}
        </section>

        <section className={styles.card}>
          <h2 className={styles.cardTitle}>{t('dashboard.recentActivity')}</h2>
          {activity.isLoading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} height={40} />
              ))}
            </div>
          ) : (
            <div className={styles.activity}>
              {activity.data?.items.slice(0, 6).map((item) => (
                <div key={item.id} className={styles.activity__item}>
                  <Avatar name={item.actor.name} size="sm" />
                  <div className={styles.activity__text}>
                    <strong>{item.actor.name}</strong> {item.message}
                    <div className={styles.activity__time}>{formatRelative(item.createdAt)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <button
        className={styles.fab}
        aria-label={t('dashboard.quickAdd')}
        onClick={() => setQuickAddOpen(true)}
      >
        <Plus size={24} />
      </button>

      <TaskFormSlideOver open={quickAddOpen} onOpenChange={setQuickAddOpen} />
    </div>
  )
}

interface StatCardProps {
  label: string
  value: string | number | null
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className={styles.stat}>
      <span className={styles.stat__label}>{label}</span>
      <span className={styles.stat__value}>{value ?? <Skeleton width={60} height={32} />}</span>
    </div>
  )
}
