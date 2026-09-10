import { cn } from '@core/utils/format'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/Button'

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line px-6 py-10 text-center"
    >
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-teal/25 border-t-teal" />
      <p className="text-sm text-ink/60 dark:text-foam/60">{label}</p>
    </div>
  )
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string
  onRetry?: () => void
}) {
  return (
    <div
      role="alert"
      className="flex min-h-40 flex-col items-center justify-center gap-4 rounded-2xl border border-amber/30 bg-amber/5 px-6 py-10 text-center"
    >
      <p className="max-w-md text-sm text-ink/75 dark:text-foam/75">{message}</p>
      {onRetry ? (
        <Button type="button" variant="secondary" size="sm" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  )
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line px-6 py-10 text-center">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      {description ? (
        <p className="max-w-md text-sm text-ink/60 dark:text-foam/60">
          {description}
        </p>
      ) : null}
      {action}
    </div>
  )
}

export function StatusBadge({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-lg border border-teal/25 bg-teal/10 px-2.5 py-1 text-xs font-semibold tracking-wide text-teal-deep uppercase dark:text-teal-bright',
        className,
      )}
    >
      {children}
    </span>
  )
}
