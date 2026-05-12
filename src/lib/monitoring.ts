import { ApplicationInsights } from '@microsoft/applicationinsights-web'
import Clarity from '@microsoft/clarity'

let appInsights: ApplicationInsights | null = null
let initialized = false

export const initMonitoring = (): void => {
  if (initialized) return
  initialized = true

  const aiKey = import.meta.env.VITE_APP_INSIGHTS_KEY
  const clarityId = import.meta.env.VITE_CLARITY_PROJECT_ID

  if (aiKey) {
    appInsights = new ApplicationInsights({
      config: {
        instrumentationKey: aiKey,
        enableAutoRouteTracking: false,
        disableTelemetry: false,
      },
    })
    appInsights.loadAppInsights()
  }

  if (clarityId) {
    try {
      Clarity.init(clarityId)
    } catch {
      // No-op: Clarity may be blocked by ad-blockers.
    }
  }
}

export const trackPageView = (name: string): void => {
  appInsights?.trackPageView({ name })
}

export const trackEvent = (name: string, properties?: Record<string, string>): void => {
  appInsights?.trackEvent({ name }, properties)
}

export const trackException = (error: Error, properties?: Record<string, string>): void => {
  appInsights?.trackException({ exception: error }, properties)
}

export const setUserContext = (userId: string): void => {
  appInsights?.setAuthenticatedUserContext(userId)
}
