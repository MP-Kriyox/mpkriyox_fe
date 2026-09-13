import { Seo } from '@/components/seo/Seo'
import { FinalCtaSection } from '@/components/sections/FinalCtaSection'
import { Container } from '@/components/ui/Section'
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/components/ui/States'
import { useCompanyInfo } from '@/hooks/useCompany'

export function AboutPage() {
  const { data, status, error, reload } = useCompanyInfo()

  return (
    <>
      <Seo
        title="About"
        description="Learn about MP Kriyox Pvt Ltd — custom business systems, full-stack engineering, AI/ML, SaaS, and operations support."
        path="/about"
      />
      <section className="relative overflow-hidden pt-12 pb-8 sm:pt-16">
        <div className="pointer-events-none absolute inset-0 grid-overlay opacity-50" />
        <Container className="relative">
          <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            About
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            One team — for your business, and for our own products.
          </h1>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          {status === 'loading' || status === 'idle' ? (
            <LoadingState label="Loading company information…" />
          ) : null}
          {status === 'error' ? (
            <ErrorState
              message={error ?? 'Unable to load company information.'}
              onRetry={reload}
            />
          ) : null}
          {status === 'success' && !data ? (
            <EmptyState title="Company information unavailable" />
          ) : null}
          {status === 'success' && data ? (
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-8">
                <article className="surface rounded-2xl p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-semibold">
                    Who we are
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink/70 dark:text-foam/70">
                    {data.about}
                  </p>
                </article>
                <article className="surface rounded-2xl p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-semibold">
                    Mission
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink/70 dark:text-foam/70">
                    {data.mission}
                  </p>
                </article>
                <article className="surface rounded-2xl p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-semibold">
                    Vision
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink/70 dark:text-foam/70">
                    {data.vision}
                  </p>
                </article>
              </div>
              <aside className="surface h-fit rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold">
                  Focus areas
                </h2>
                <ul className="mt-5 space-y-3">
                  {data.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-xl border border-line/70 px-4 py-3 text-sm"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-line/70 pt-6 text-sm text-ink/60 dark:text-foam/60">
                  <p className="font-medium text-ink dark:text-foam">
                    {data.legalName}
                  </p>
                  <p className="mt-2">{data.locationLabel}</p>
                  <p className="mt-1">{data.email}</p>
                </div>
              </aside>
            </div>
          ) : null}
        </Container>
      </section>
      <FinalCtaSection />
    </>
  )
}
