# K1 Vanilla React Demo

A production-grade **React 19** SPA scaffolded to mirror an internal Angular 21 + NGXS + PrimeNG application — without Next.js and without Tailwind. Styling is 100% SCSS Modules; everything else is the React ecosystem mapping of the Angular stack.

## Stack

| Angular | React |
| --- | --- |
| `@angular/router` | `react-router-dom v7` (`createBrowserRouter`, nested routes) |
| `@angular/forms` | `react-hook-form` + `zod` |
| `@angular/animations` | `framer-motion` |
| `@angular/cdk` | `@radix-ui/*` headless primitives |
| `@ngxs/store` (+ storage plugin) | `zustand` (+ `persist` middleware) |
| `rxjs` services | `@tanstack/react-query` |
| `primeng` + `primeicons` | Radix + SCSS theme, `lucide-react` icons |
| `@ng-select/ng-select` | `react-select` (incl. creatable) |
| `@ngx-translate/core` | `i18next` + `react-i18next` |
| `ngx-mask`, `ngx-toastr`, `ngx-clipboard`, `ngx-filesize` | `react-imask`, `sonner`, `usehooks-ts`, `filesize` |
| `chart.js` + `ng-qrcode` | `chart.js` + `react-chartjs-2`, `qrcode.react` |
| `@azure/msal-angular` | `@azure/msal-react` |
| `@microsoft/applicationinsights-web` + `@microsoft/clarity` | identical |
| Jest + `@storybook/angular` | Jest + `@storybook/react` |

## Quick start

```bash
npm install
cp .env.example .env
npm run dev
```

The app boots with MSW intercepting `/api/*`, so no real backend is required. Login with the seeded demo credentials shown on the login screen.

### Scripts

- `npm run dev` — Vite dev server with MSW
- `npm run build` — type-check + production bundle
- `npm run preview` — preview the production build
- `npm run lint` / `npm run format`
- `npm run test` / `npm run test:watch` — Jest + Testing Library
- `npm run storybook` — Storybook on `:6006` with `msw-storybook-addon`

## Folder layout

```
src/
  components/
    layout/        AppLayout, Sidebar, Header
    ui/            Button, Badge, Avatar, Input, Select, Spinner, Skeleton
    common/        DataTable, SlideOver, ConfirmDialog, EmptyState, ErrorBoundary
  features/        Angular-style feature modules (barrel exports)
    auth/          ProtectedRoute, LoginPage, useLogin
    dashboard/     stat cards + chart + activity feed + quick-add FAB
    tasks/         table, filters, slide-over form, bulk bar, detail page
    team/          card grid, role filter, invite slide-over, QR popover
    settings/      Radix Tabs: General | Notifications | Security | Danger Zone
    notifications/ slide-over panel with polling + read state
    misc/          NotFoundPage
  hooks/           useDebounce, usePageView
  lib/             api-client, query-client, i18n, msal-config, monitoring
  mocks/           MSW handlers + fixtures + in-memory db
  router/          createBrowserRouter setup
  stores/          auth, theme, task, ui (Zustand)
  styles/          _variables, _mixins, _typography, _animations, _reset, global.scss
  types/           shared TS interfaces
  utils/           cn, formatDate, formatFileSize, validators
  locales/         en.json, de.json
```

## Styling conventions

- All component styles live in colocated `*.module.scss` files.
- Design tokens (colors, spacing, radii, typography, shadows, z-index, breakpoints) are in `src/styles/_variables.scss`.
- Mixins (`respond-to`, `flex-center`, `truncate`, `card`, `focus-ring`, `transition`, …) live in `_mixins.scss`.
- Dark mode is driven by CSS custom properties on `:root[data-theme='dark']`, toggled by `theme.store.ts`.
- BEM naming inside each module: `.card`, `.card__title`, `.card--overdue`.

## State

- **Zustand stores** mirror each NGXS `@State`:
  - `auth.store.ts` — user/token/auth flag (persisted)
  - `theme.store.ts` — light/dark (persisted)
  - `task.store.ts` — selection/filters/sort
  - `ui.store.ts` — sidebar/modal/notification badge (sidebar persisted)
- **TanStack Query** owns server state. All mutations invalidate the relevant keys and surface success/error via `sonner` toasts.

## Forms

Every form uses `react-hook-form` + `zod` via `@hookform/resolvers/zod`. The pattern:

```ts
const schema = z.object({ title: z.string().min(3) })
const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })
```

Field-level errors render under each `Input`/`Textarea`. Buttons show a spinner while `isSubmitting`. `Controller` wraps non-native fields (`react-select`, `react-imask`).

## Auth

- `@azure/msal-react` is wired up via `MsalProvider` in `App.tsx`.
- The login page provides a mocked Microsoft button and a demo email/password flow that calls the MSW handler at `/api/auth/login`.
- `ProtectedRoute` plays the role of Angular's `CanActivate` guard.

## Monitoring

`src/lib/monitoring.ts` provides `initMonitoring`, `trackPageView`, `trackEvent`, `trackException`, and `setUserContext`. Application Insights and Clarity initialize only when their env vars are set, so dev runs noop. The `usePageView` hook is called from every page.

## MSW

`src/mocks/handlers/*.ts` define realistic latency (200–600ms) and back the entire UI. The in-memory `db.ts` mutates across requests so create/update/delete feels real.

## Storybook

`@storybook/react-vite` with `addon-essentials`, `addon-a11y`, `addon-docs`, and `msw-storybook-addon`. Stories live next to their components (`*.stories.tsx`) and import the same SCSS modules as the production code.
