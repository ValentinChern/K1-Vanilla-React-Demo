import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Navigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuthStore } from '@/stores/auth.store'
import { usePageView } from '@/hooks/usePageView'
import { useLogin } from './useLogin'
import styles from './LoginPage.module.scss'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Minimum 6 characters'),
})

type LoginFormData = z.infer<typeof loginSchema>

export function LoginPage() {
  usePageView('login')
  const { t } = useTranslation()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const { mutate, isPending } = useLogin()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'demo.user@example.com', password: 'password' },
  })

  if (isAuthenticated) return <Navigate to="/" replace />

  return (
    <div className={styles.page}>
      <aside className={styles.aside}>
        <div className={styles.aside__brand}>
          <div className={styles.aside__brandMark}>K1</div>
          {t('app.name')}
        </div>
        <div className={styles.aside__pitch}>
          <h1>{t('login.heroTitle')}</h1>
          <p>{t('login.heroBody')}</p>
        </div>
        <div className={styles.aside__footer}>© K1 Task Hub · Demo build</div>
      </aside>

      <motion.div
        className={styles.form}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <form
          className={styles.form__inner}
          onSubmit={handleSubmit((values) => mutate(values))}
          noValidate
        >
          <h2 className={styles.form__title}>{t('login.title')}</h2>
          <p className={styles.form__lead}>{t('login.lead')}</p>

          <Button variant="secondary" block iconStart={<MicrosoftIcon />} type="button">
            {t('login.msSignIn')}
          </Button>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)' }} />

          <Input
            label={t('login.email')}
            type="email"
            autoComplete="email"
            required
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label={t('login.password')}
            type="password"
            autoComplete="current-password"
            required
            error={errors.password?.message}
            {...register('password')}
          />

          <Button type="submit" block loading={isPending}>
            {t('login.submit')}
          </Button>

          <div className={styles.demo}>
            <strong>{t('login.demoCredentials')}</strong>
            <br />
            demo.user@example.com / password
          </div>
        </form>
      </motion.div>
    </div>
  )
}

function MicrosoftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
      <rect x="1" y="1" width="6" height="6" fill="#f25022" />
      <rect x="9" y="1" width="6" height="6" fill="#7fba00" />
      <rect x="1" y="9" width="6" height="6" fill="#00a4ef" />
      <rect x="9" y="9" width="6" height="6" fill="#ffb900" />
    </svg>
  )
}
