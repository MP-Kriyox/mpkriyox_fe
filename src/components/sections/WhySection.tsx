import { Section } from '@/components/ui/Section'
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/components/ui/States'
import { useValuePropositions } from '@/hooks/useCompany'

export function WhySection() {
  const { data, status, error, reload } = useValuePropositions()

  return (
    <Section
      id="why"
      eyebrow="Why MP Kriyox"
      title="Clarity, craft, and architecture that travels."
      description="We build for longevity — products and systems that stay understandable as they grow."
      tone="muted"
    >
      {status === 'loading' || status === 'idle' ? (
        <LoadingState />
      ) : null}
      {status === 'error' ? (
        <ErrorState
          message={error ?? 'Unable to load company values.'}
          onRetry={reload}
        />
      ) : null}
      {status === 'success' && data && data.length === 0 ? (
        <EmptyState title="More coming soon" />
      ) : null}
      {status === 'success' && data && data.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {data.map((item) => (
            <article key={item.id} className="surface rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65 dark:text-foam/65">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      ) : null}
    </Section>
  )
}
