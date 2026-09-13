import { CapabilityCard } from '@/components/capabilities/CapabilityCard'
import { Section } from '@/components/ui/Section'
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/components/ui/States'
import { useCapabilities } from '@/hooks/useCapabilities'

export function CapabilitiesPreviewSection() {
  const { data, status, error, reload } = useCapabilities()

  return (
    <Section
      id="capabilities"
      eyebrow="Technology capabilities"
      title="Capabilities that compound."
      description="Custom systems, full-stack delivery, AI/ML, SaaS, marketing, cloud support, and BPO — the right tool for the job."
    >
      {status === 'loading' || status === 'idle' ? (
        <LoadingState label="Loading capabilities…" />
      ) : null}
      {status === 'error' ? (
        <ErrorState
          message={error ?? 'Unable to load capabilities.'}
          onRetry={reload}
        />
      ) : null}
      {status === 'success' && data && data.length === 0 ? (
        <EmptyState
          title="Capabilities coming soon"
          description="We are preparing a detailed view of our technology capabilities."
        />
      ) : null}
      {status === 'success' && data && data.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {data.map((capability) => (
            <CapabilityCard key={capability.id} capability={capability} />
          ))}
        </div>
      ) : null}
    </Section>
  )
}
