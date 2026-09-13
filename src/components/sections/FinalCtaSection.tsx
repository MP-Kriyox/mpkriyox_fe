import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'

export function FinalCtaSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] bg-ink px-6 py-12 text-foam sm:px-10 sm:py-14 lg:px-14">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            aria-hidden
            style={{
              background:
                'radial-gradient(ellipse 60% 80% at 100% 0%, rgba(255,159,252,0.28), transparent 55%), radial-gradient(ellipse 50% 60% at 0% 100%, rgba(82,39,255,0.22), transparent 50%)',
            }}
          />
          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-teal-bright uppercase">
              Next step
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Need systems that run your real operations?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foam/65 sm:text-lg">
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
                className="border-white/15 bg-white/5 text-foam hover:border-teal/40 hover:text-teal-bright"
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
