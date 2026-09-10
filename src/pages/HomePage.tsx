import { Seo } from '@/components/seo/Seo'
import { ApproachSection } from '@/components/sections/ApproachSection'
import { CapabilitiesPreviewSection } from '@/components/sections/CapabilitiesPreviewSection'
import { FinalCtaSection } from '@/components/sections/FinalCtaSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { ProductsPreviewSection } from '@/components/sections/ProductsPreviewSection'
import { WhatWeDoSection } from '@/components/sections/WhatWeDoSection'
import { WhySection } from '@/components/sections/WhySection'
import { Section } from '@/components/ui/Section'

export function HomePage() {
  return (
    <>
      <Seo
        title="MP Kriyox Pvt Ltd"
        description="MP Kriyox builds in-house software systems and SaaS products. Building technology for what comes next."
        path="/"
      />
      <HeroSection />
      <WhatWeDoSection />
      <Section
        eyebrow="In-house systems"
        title="Systems that encode how work really happens."
        description="Internal platforms should feel like infrastructure — reliable, role-aware, and shaped by operational reality rather than generic templates."
      >
        <div className="surface grid gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-semibold">
              Operational clarity
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65 dark:text-foam/65">
              We design in-house software around ownership, workflow, and the
              decisions teams make every day — so the system becomes a source of
              truth instead of another place to check.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold">
              Built to evolve
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65 dark:text-foam/65">
              Module boundaries, typed contracts, and service layers keep
              internal systems adaptable as processes and teams change.
            </p>
          </div>
        </div>
      </Section>
      <Section
        eyebrow="SaaS products"
        title="Products with foundations ready for growth."
        description="SaaS work at MP Kriyox emphasizes tenancy thinking, focused UX, and API contracts that can support web today and mobile later."
        tone="muted"
      >
        <ul className="grid gap-3 sm:grid-cols-3">
          {[
            'Multi-tenant architecture thinking',
            'Clear product surfaces',
            'API-first client readiness',
          ].map((item) => (
            <li
              key={item}
              className="surface rounded-2xl px-5 py-6 text-sm font-medium"
            >
              {item}
            </li>
          ))}
        </ul>
      </Section>
      <CapabilitiesPreviewSection />
      <ProductsPreviewSection />
      <ApproachSection />
      <WhySection />
      <FinalCtaSection />
    </>
  )
}
