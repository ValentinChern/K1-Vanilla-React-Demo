import { useEffect } from 'react'
import { trackPageView } from '@/lib/monitoring'

export const usePageView = (name: string): void => {
  useEffect(() => {
    trackPageView(name)
  }, [name])
}
