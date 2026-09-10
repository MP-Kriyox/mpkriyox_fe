import type { Capability } from '@core/types'
import { Link } from 'react-router-dom'

export function CapabilityCard({ capability }: { capability: Capability }) {
  return (
    <article className="surface flex h-full flex-col rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-teal/35">
      <div className="mb-4 h-1 w-12 rounded-full bg-teal shimmer-line" />
      <h3 className="font-display text-xl font-semibold tracking-tight">
        {capability.name}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65 dark:text-foam/65">
        {capability.summary}
      </p>
      <Link
        to="/capabilities"
        className="mt-6 text-sm font-semibold text-teal-deep dark:text-teal-bright"
      >
        Explore capabilities →
      </Link>
    </article>
  )
}
