import { Section } from '@/components/ui/Section'
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/components/ui/States'
import { useApproachSteps } from '@/hooks/useCompany'

export function ApproachSection() {
  const { data, status, error, reload } = useApproachSteps()

  return (
    <Section
      id="approach"
      eyebrow="Our approach"
      title="A deliberate path from reality to release."
      description="We treat product work as a sequence of clear decisions — understand, shape, build, refine."
    >
      {status === 'loading' || status === 'idle' ? (
        <LoadingState label="Loading approach…" />
      ) : null}
      {status === 'error' ? (
        <ErrorState
          message={error ?? 'Unable to load approach steps.'}
          onRetry={reload}
        />
      ) : null}
      {status === 'success' && data && data.length === 0 ? (
        <EmptyState title="Approach details coming soon" />
      ) : null}
      {status === 'success' && data && data.length > 0 ? (
        <ol className="grid gap-4 md:grid-cols-2">
          {data.map((step) => (
            <li
              key={step.id}
              className="surface relative overflow-hidden rounded-2xl p-6"
            >
              <span className="font-display text-4xl font-semibold text-teal/25">
                {String(step.order).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65 dark:text-foam/65">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      ) : null}
    </Section>
  )
}
