import { Seo } from '@/components/seo/Seo'
import { FinalCtaSection } from '@/components/sections/FinalCtaSection'
import { Container } from '@/components/ui/Section'
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/components/ui/States'
import { useCapabilities } from '@/hooks/useCapabilities'
import { useProducts } from '@/hooks/useProducts'
import { Link } from 'react-router-dom'

export function CapabilitiesPage() {
  const capabilities = useCapabilities()
  const products = useProducts()

  return (
    <>
      <Seo
        title="Capabilities"
        description="MP Kriyox capabilities across custom business systems, full-stack engineering, AI/ML, SaaS, digital marketing, cloud support, and BPO."
        path="/capabilities"
      />
      <section className="pt-12 pb-8 sm:pt-16">
        <Container>
          <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            Capabilities / Services
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Capabilities for real operations — and real products.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/65 sm:text-lg dark:text-foam/65">
            Client Studio or in-house: we build and run systems end to end.
            Traditional ML where it fits, AI where it earns its place, and
            support answered by people — not ticket queues.
          </p>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          {capabilities.status === 'loading' ||
          capabilities.status === 'idle' ? (
            <LoadingState label="Loading capabilities…" />
          ) : null}
          {capabilities.status === 'error' ? (
            <ErrorState
              message={
                capabilities.error ?? 'Unable to load capabilities.'
              }
              onRetry={capabilities.reload}
            />
          ) : null}
          {capabilities.status === 'success' &&
          capabilities.data &&
          capabilities.data.length === 0 ? (
            <EmptyState title="Capabilities coming soon" />
          ) : null}
          {capabilities.status === 'success' &&
          capabilities.data &&
          capabilities.data.length > 0 ? (
            <div className="space-y-6">
              {capabilities.data.map((capability) => {
                const related =
                  products.data?.filter((product) =>
                    capability.relatedProductSlugs.includes(product.slug),
                  ) ?? []

                return (
                  <article
                    key={capability.id}
                    id={capability.slug}
                    className="surface scroll-mt-28 rounded-2xl p-6 sm:p-8"
                  >
                    <h2 className="font-display text-2xl font-semibold tracking-tight">
                      {capability.name}
                    </h2>
                    <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink/70 dark:text-foam/70">
                      {capability.description}
                    </p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {capability.outcomes.map((outcome) => (
                        <p
                          key={outcome}
                          className="rounded-xl border border-line/70 px-4 py-3 text-sm"
                        >
                          {outcome}
                        </p>
                      ))}
                    </div>
                    {related.length > 0 ? (
                      <div className="mt-6 border-t border-line/70 pt-5">
                        <p className="text-xs font-semibold tracking-[0.14em] text-ink/45 uppercase dark:text-foam/45">
                          Related products
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {related.map((product) => (
                            <li key={product.id}>
                              <Link
                                to={`/products/${product.slug}`}
                                className="inline-flex rounded-lg bg-teal/10 px-3 py-1.5 text-sm font-semibold text-teal-deep dark:text-teal-bright"
                              >
                                {product.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </article>
                )
              })}
            </div>
          ) : null}
        </Container>
      </section>
      <FinalCtaSection />
    </>
  )
}
