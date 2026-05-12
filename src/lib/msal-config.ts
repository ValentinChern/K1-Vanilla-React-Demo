import { PublicClientApplication, type Configuration, LogLevel } from '@azure/msal-browser'

export const msalConfig: Configuration = {
  auth: {
    clientId: import.meta.env.VITE_MSAL_CLIENT_ID || '00000000-0000-0000-0000-000000000000',
    authority: `https://login.microsoftonline.com/${
      import.meta.env.VITE_MSAL_TENANT_ID || 'common'
    }`,
    redirectUri: import.meta.env.VITE_MSAL_REDIRECT_URI || window.location.origin,
    postLogoutRedirectUri: '/login',
    navigateToLoginRequestUrl: true,
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
  system: {
    loggerOptions: {
      logLevel: LogLevel.Warning,
      loggerCallback: () => {
        // Wired up to AppInsights in production.
      },
      piiLoggingEnabled: false,
    },
  },
}

export const loginRequest = {
  scopes: ['User.Read', 'openid', 'profile'],
}

export const msalInstance = new PublicClientApplication(msalConfig)
void msalInstance.initialize()
