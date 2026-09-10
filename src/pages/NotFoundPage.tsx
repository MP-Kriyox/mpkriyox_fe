import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'

export function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page not found"
        description="The page you requested could not be found on the MP Kriyox website."
        path="/404"
      />
      <section className="flex flex-1 items-center py-24">
        <Container className="text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            404
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            This page does not exist.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base text-ink/65 dark:text-foam/65">
            The link may be outdated, or the page may have moved. Head back to
            the homepage or explore products.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/">Back home</Button>
            <Button to="/products" variant="secondary">
              View products
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
