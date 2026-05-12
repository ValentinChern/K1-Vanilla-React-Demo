import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { trackException } from '@/lib/monitoring'
import styles from './ErrorBoundary.module.scss'

interface Props {
  fallback?: (props: { error: Error; reset: () => void }) => ReactNode
  children: ReactNode
}

interface State {
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    trackException(error, { componentStack: info.componentStack ?? '' })
  }

  reset = () => this.setState({ error: null })

  render() {
    if (this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback({ error: this.state.error, reset: this.reset })
      }
      return (
        <div className={styles.fallback} role="alert">
          <div className={styles.fallback__icon}>
            <AlertTriangle size={24} />
          </div>
          <h2 className={styles.fallback__title}>Something went wrong</h2>
          <p className={styles.fallback__message}>
            We hit an unexpected error rendering this page. You can retry, or refresh the app.
          </p>
          <pre className={styles.fallback__details}>{this.state.error.message}</pre>
          <Button onClick={this.reset}>Retry</Button>
        </div>
      )
    }
    return this.props.children
  }
}
