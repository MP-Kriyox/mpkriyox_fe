import { ProductCard } from '@/components/products/ProductCard'
import { Seo } from '@/components/seo/Seo'
import { Container } from '@/components/ui/Section'
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/components/ui/States'
import { useProducts } from '@/hooks/useProducts'

export function ProductsPage() {
  const { data, status, error, reload } = useProducts()

  return (
    <>
      <Seo
        title="Products"
        description="Explore MP Kriyox products across in-house systems and SaaS — including work in development and coming soon."
        path="/products"
      />
      <section className="pt-12 pb-8 sm:pt-16">
        <Container>
          <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            Products
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Products shaped with patience and precision.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/65 sm:text-lg dark:text-foam/65">
            Early product work across operational systems and SaaS foundations.
            Status is shown transparently — live, in development, or coming
            soon.
          </p>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          {status === 'loading' || status === 'idle' ? (
            <LoadingState label="Loading products…" />
          ) : null}
          {status === 'error' ? (
            <ErrorState
              message={error ?? 'Unable to load products.'}
              onRetry={reload}
            />
          ) : null}
          {status === 'success' && data && data.length === 0 ? (
            <EmptyState
              title="No products yet"
              description="Product listings will appear here as releases are ready to share."
            />
          ) : null}
          {status === 'success' && data && data.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {data.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : null}
        </Container>
      </section>
    </>
  )
}
