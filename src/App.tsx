import { useEffect } from 'react'
import { RouterProvider } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { MsalProvider } from '@azure/msal-react'
import { Toaster } from 'sonner'
import { router } from './router'
import { queryClient } from './lib/query-client'
import { msalInstance } from './lib/msal-config'
import { initMonitoring } from './lib/monitoring'
import { useThemeStore } from './stores/theme.store'

export function App() {
  const mode = useThemeStore((s) => s.mode)

  useEffect(() => {
    initMonitoring()
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = mode
  }, [mode])

  return (
    <MsalProvider instance={msalInstance}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <Toaster position="top-right" richColors closeButton />
      </QueryClientProvider>
    </MsalProvider>
  )
}
