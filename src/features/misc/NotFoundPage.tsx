import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Compass } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/common/EmptyState'

export function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <EmptyState
        icon={<Compass size={24} />}
        title={t('notFound.title')}
        message={t('notFound.message')}
        action={
          <Link to="/">
            <Button>{t('notFound.cta')}</Button>
          </Link>
        }
      />
    </div>
  )
}
