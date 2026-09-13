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
        description="MP Kriyox builds custom business systems, full-stack products, AI/ML, SaaS, and operations support — for clients and in-house."
        path="/"
      />
      <HeroSection />
      <WhatWeDoSection />
      <Section
        eyebrow="Custom business systems"
        title="Systems that run your actual operations."
        description="Software built as lasting infrastructure — from the first line of code to every customer, one team end to end. For client businesses, and for our own."
      >
        <div className="surface grid gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-semibold">
              Built around how work happens
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65 dark:text-foam/65">
              We design internal systems your team actually runs on — shaped by
              real operating processes, not generic templates.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold">
              Yours to own
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65 dark:text-foam/65">
              Lasting infrastructure with clear ownership — software that stays
              coherent after launch, not a demo that ages poorly.
            </p>
          </div>
        </div>
      </Section>
      <Section
        eyebrow="AI · Data Science · ML"
        title="The right tool, not the expensive one."
        description="Math that works on your latest models. Agents that observe, decide, and act inside your systems. Predictive analytics and forecasting without enterprise sticker shock."
        tone="muted"
      >
        <ul className="grid gap-3 sm:grid-cols-3">
          {[
            'Traditional ML where it fits',
            'AI where it earns its place',
            'Forecasting without enterprise tax',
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
      <Section
        eyebrow="SaaS products"
        title="Engineered for growth from day one."
        description="Multi-tenant and API-first. Billing, onboarding, and analytics built from the beginning — not bolted on later."
      >
        <ul className="grid gap-3 sm:grid-cols-3">
          {[
            'Multi-tenant from day one',
            'API-first contracts',
            'Billing & analytics built in early',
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
