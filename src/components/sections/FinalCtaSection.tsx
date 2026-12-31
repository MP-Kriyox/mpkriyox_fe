import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'

export function FinalCtaSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-xl bg-mist px-6 py-12 text-ink sm:px-10 sm:py-14 lg:px-14">
          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
              Next step
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Need systems that run your real operations?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/65 sm:text-lg">
              Tell us what you are building or running. We will respond with
              clarity on fit — Client Studio or in-house craft, and the right
              tools for the job.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/contact" size="lg">
                Contact MP Kriyox
              </Button>
              <Button
                to="/capabilities"
                variant="secondary"
                size="lg"
              >
                View capabilities
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
