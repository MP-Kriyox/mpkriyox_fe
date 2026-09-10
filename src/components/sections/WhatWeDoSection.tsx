import { Section } from '@/components/ui/Section'

const pillars = [
  {
    title: 'In-House Systems',
    description:
      'Operational platforms and internal tools shaped around how organizations actually work — with durable structure and clear ownership.',
  },
  {
    title: 'SaaS Products',
    description:
      'Product foundations designed for multi-tenant growth, focused interfaces, and API contracts that support future clients.',
  },
  {
    title: 'Shared Foundations',
    description:
      'Typed models, services, and validation kept reusable so web and future mobile apps can share the same core logic.',
  },
]

export function WhatWeDoSection() {
  return (
    <Section
      id="what-we-do"
      eyebrow="What we do"
      title="Software built as lasting infrastructure."
      description="MP Kriyox focuses on systems and products that remain coherent after launch — not disposable interfaces."
      tone="muted"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((pillar) => (
          <article
            key={pillar.title}
            className="surface rounded-2xl p-6 sm:p-7"
          >
            <h3 className="font-display text-xl font-semibold tracking-tight">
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
