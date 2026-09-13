import { Section } from '@/components/ui/Section'

const deliveryModes = [
  {
    title: 'Client Studio',
    eyebrow: 'Built for you',
    description:
      'Everything below, we build and run for you — custom systems, full-stack product work, AI/ML, SaaS, cloud support, and operations on the software we ship.',
  },
  {
    title: 'In-House',
    eyebrow: 'When we are the client',
    description:
      'The same craft, applied to our own products. Alongside client work, we build and run tools on our budget and deadlines — engineered to compete in the open market.',
  },
]

const pillars = [
  {
    title: 'Custom Business Systems',
    description:
      'Internal systems that run your actual operations — software built as lasting infrastructure, yours to own.',
  },
  {
    title: 'Full-Stack Engineering',
    description:
      'Web, mobile (Android, iOS, Linux mobile), and cloud — front to back, one team. No handoffs, no gaps.',
  },
  {
    title: 'AI, Data Science & ML',
    description:
      'Forecasting, predictive analytics, and agents that observe, decide, and act — the right tool, not the expensive one.',
  },
  {
    title: 'SaaS Products',
    description:
      'Multi-tenant, API-first products engineered for growth from day one — billing, onboarding, and analytics built in early.',
  },
  {
    title: 'Digital Marketing',
    description:
      'Every rupee traced to a valid result — budget accountability beyond empty impressions.',
  },
  {
    title: 'Cloud Support & BPO',
    description:
      'Cloud sized to your load, answered by real people. Back-office work run on the software we build — automate first, then staff.',
  },
]

export function WhatWeDoSection() {
  return (
    <Section
      id="what-we-do"
      eyebrow="What we do"
      title="Software built as lasting infrastructure."
      description="We build and run systems for client businesses — and the same way for our own products. One team, end to end."
      tone="muted"
    >
      <div className="mb-8 grid gap-4 md:grid-cols-2">
        {deliveryModes.map((mode) => (
          <article key={mode.title} className="surface rounded-2xl p-6 sm:p-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">
              {mode.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold tracking-tight sm:text-2xl">
              {mode.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65 dark:text-foam/65">
              {mode.description}
            </p>
          </article>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((pillar) => (
          <article
            key={pillar.title}
            className="surface rounded-2xl p-6 sm:p-7"
          >
            <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
              {pillar.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65 dark:text-foam/65">
              {pillar.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  )
}
