import { cn } from '@core/utils/format'
import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
  className?: string
  tone?: 'default' | 'muted'
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  tone = 'default',
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative py-16 sm:py-20 lg:py-24',
        tone === 'muted' && 'bg-black/[0.02] dark:bg-white/[0.02]',
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl sm:mb-12">
          {eyebrow ? (
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-teal uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-base leading-relaxed text-ink/65 dark:text-foam/65 sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  )
}

export function Container({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </div>
  )
}
