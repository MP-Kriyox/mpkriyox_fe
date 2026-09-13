import { ProductCard } from '@/components/products/ProductCard'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/components/ui/States'
import { useFeaturedProducts } from '@/hooks/useProducts'

export function ProductsPreviewSection() {
  const { data, status, error, reload } = useFeaturedProducts()

  return (
    <Section
      id="products"
      eyebrow="Products / Coming soon"
      title="Products in motion."
      description="Early product work across Client Studio systems and our own SaaS — shaped carefully before scale."
      tone="muted"
    >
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
          title="Products coming soon"
          description="Product details will appear here as releases take shape."
        />
      ) : null}
      {status === 'success' && data && data.length > 0 ? (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-8">
            <Button to="/products" variant="secondary">
              View all products
            </Button>
          </div>
        </>
      ) : null}
    </Section>
  )
}
