import React from 'react'
import type { Preview } from '@storybook/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { initialize, mswLoader } from 'msw-storybook-addon'
import { queryClient } from '../src/lib/query-client'
import { handlers } from '../src/mocks/handlers'
import '../src/lib/i18n'
import '../src/styles/global.scss'

initialize({ onUnhandledRequest: 'bypass' })

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    msw: { handlers },
  },
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <div style={{ padding: 24, background: 'var(--color-surface)', minHeight: '100vh' }}>
          <Story />
        </div>
      </QueryClientProvider>
    ),
  ],
  loaders: [mswLoader],
}

export default preview
