/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_MSAL_CLIENT_ID: string
  readonly VITE_MSAL_TENANT_ID: string
  readonly VITE_MSAL_REDIRECT_URI: string
  readonly VITE_APP_INSIGHTS_KEY: string
  readonly VITE_CLARITY_PROJECT_ID: string
  readonly VITE_ENABLE_MOCKS: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
