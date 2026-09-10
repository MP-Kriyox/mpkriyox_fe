import { Link, useParams } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import {
  EmptyState,
  ErrorState,
  LoadingState,
  StatusBadge,
} from '@/components/ui/States'
import { formatProductStatus } from '@core/utils/format'
import { useProduct } from '@/hooks/useProducts'

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data: product, status, error, reload } = useProduct(slug)

  return (
    <>
      {product ? (
        <Seo
          title={product.name}
          description={product.description}
          path={`/products/${product.slug}`}
        />
      ) : (
        <Seo
          title="Product"
          description="Product details from MP Kriyox."
          path={`/products/${slug ?? ''}`}
        />
      )}

      <section className="pt-12 pb-20 sm:pt-16">
        <Container>
          <p className="mb-6">
            <Link
              to="/products"
              className="text-sm font-semibold text-teal-deep dark:text-teal-bright"
            >
              ← All products
            </Link>
          </p>

          {status === 'loading' || status === 'idle' ? (
            <LoadingState label="Loading product…" />
          ) : null}

          {status === 'error' ? (
            <div className="space-y-6">
              <ErrorState
                message={error ?? 'Unable to load this product.'}
                onRetry={reload}
              />
              <EmptyState
                title="Product not found"
                description="The product you are looking for may be unavailable or the link may be incorrect."
                action={
                  <Button to="/products" variant="secondary" size="sm">
                    Browse products
                  </Button>
                }
              />
            </div>
          ) : null}

          {status === 'success' && product ? (
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge>
                    {formatProductStatus(product.status)}
                  </StatusBadge>
                  <span className="text-xs font-medium tracking-wide text-ink/45 uppercase dark:text-foam/45">
                    {product.category}
                  </span>
                </div>
                <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-3 text-lg font-medium text-teal-deep dark:text-teal-bright">
                  {product.tagline}
                </p>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/70 dark:text-foam/70">
                  {product.longDescription}
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {product.highlights.map((item) => (
                    <article
                      key={item.title}
                      className="surface rounded-2xl p-5"
                    >
                      <h2 className="font-display text-base font-semibold">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-ink/65 dark:text-foam/65">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <aside className="space-y-4">
                <div className="surface rounded-2xl p-6">
                  <h2 className="font-display text-lg font-semibold">
                    Capabilities
                  </h2>
                  <ul className="mt-4 space-y-2">
                    {product.capabilities.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-line/70 px-3 py-2 text-sm"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="surface rounded-2xl p-6">
                  <h2 className="font-display text-lg font-semibold">
                    Tech focus
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {product.techFocus.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg bg-teal/10 px-3 py-1.5 text-xs font-semibold text-teal-deep dark:text-teal-bright"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button to="/contact" className="w-full">
                  Ask about this product
                </Button>
              </aside>
            </div>
          ) : null}
        </Container>
      </section>
    </>
  )
}
