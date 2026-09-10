import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-28">
      <div
        className="pointer-events-none absolute inset-0 grid-overlay opacity-70"
        aria-hidden
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div className="max-w-2xl">
            <p className="reveal text-xs font-semibold tracking-[0.2em] text-teal uppercase">
              MP Kriyox Pvt Ltd
            </p>
            <h1 className="reveal reveal-delay-1 mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem]">
              Building Technology for What Comes Next.
            </h1>
            <p className="reveal reveal-delay-2 mt-5 max-w-xl text-base leading-relaxed text-ink/65 sm:text-lg dark:text-foam/65">
              We design and build in-house software systems and SaaS products —
              durable foundations, clear interfaces, and architecture ready for
              what comes next.
            </p>
            <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button to="/products" size="lg">
                Explore products
              </Button>
              <Button to="/contact" variant="secondary" size="lg">
                Start a conversation
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="float-slow surface relative overflow-hidden rounded-[1.75rem] p-5 shadow-[var(--shadow-soft)] sm:p-6">
              <div className="absolute -top-16 -right-10 h-40 w-40 rounded-full bg-teal/20 blur-3xl" />
              <div className="absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-teal-deep/20 blur-3xl" />
              <div className="relative space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">
                    System layer
                  </p>
                  <span className="h-2 w-2 animate-[pulse-soft_2.4s_ease-in-out_infinite] rounded-full bg-teal-bright" />
                </div>
                <div className="rounded-2xl border border-line/80 bg-ink p-4 text-foam dark:bg-black/35">
                  <p className="font-display text-lg font-semibold">
                    Product architecture
                  </p>
                  <p className="mt-2 text-sm text-foam/65">
                    UI → Hooks → Services → API
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {['Types', 'Validation', 'Contracts'].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-white/10 bg-white/5 px-2 py-3 text-center text-[11px] font-medium tracking-wide uppercase"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-line/70 bg-white/60 p-4 dark:bg-white/5">
                    <p className="text-xs text-ink/50 dark:text-foam/50">
                      Focus
                    </p>
                    <p className="mt-1 font-display text-base font-semibold">
                      In-house systems
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line/70 bg-white/60 p-4 dark:bg-white/5">
                    <p className="text-xs text-ink/50 dark:text-foam/50">
                      Focus
                    </p>
                    <p className="mt-1 font-display text-base font-semibold">
                      SaaS products
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
