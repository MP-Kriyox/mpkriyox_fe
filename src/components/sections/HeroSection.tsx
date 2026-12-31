import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'

export function HeroSection() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-teal uppercase">
            MP Kriyox Pvt Ltd
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem]">
            Technology Innovation for What Comes Next.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink/65 sm:text-lg dark:text-foam/65">
            Custom business systems, full-stack products, AI and forecasting,
            SaaS, and operations support — built and run by one team, for
            clients and for our own products.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
            <Button to="/capabilities" size="lg">
              Explore capabilities
            </Button>
            <Button to="/contact" variant="secondary" size="lg">
              Start a conversation
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
