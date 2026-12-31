import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import { TextArea, TextInput } from '@/components/ui/TextField'
import { useCompanyInfo } from '@/hooks/useCompany'
import { useContactForm } from '@/hooks/useContactForm'

export function ContactPage() {
  const { data: company } = useCompanyInfo()
  const form = useContactForm()
  const contacts = [
    {
      name: company?.legalName ?? 'MP Kriyox Pvt Ltd',
      email: company?.email ?? 'mpkriyox@zohomail.in',
      location: company?.locationLabel ?? 'India',
    },
    {
      name: 'Mouli Seeram',
      title: 'Co-Founder',
      email: 'seeram.mouli@zohomail.in',
      location: 'India',
    },
    {
      name: 'Prasanth Gubbala',
      title: 'Co-Founder',
      email: 'durgaprasanthgubbala@gmail.com',
      phone: '+1 5202449392',
      location: 'USA',
    },
  ]

  return (
    <>
      <Seo
        title="Contact"
        description="Contact MP Kriyox Pvt Ltd about custom systems, full-stack build, AI/ML, SaaS, cloud support, or operations."
        path="/contact"
      />
      <section className="pt-12 pb-20 sm:pt-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
                Contact
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Let’s talk about what you’re building.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink/65 dark:text-foam/65">
                Share a short note about your system, product idea, or technical
                needs. This form simulates submission for now and will connect
                to a live API later.
              </p>

              <div className="mt-8 space-y-4">
                {contacts.map(({ name, title, email, phone, location }) => (
                  <div
                    key={email}
                    className="surface space-y-3 rounded-2xl p-6 text-sm text-ink/65 dark:text-foam/65"
                  >
                    <div>
                      <h2 className="font-semibold text-ink dark:text-foam">{name}</h2>
                      {title && <p className="mt-1 text-sm text-teal">{title}</p>}
                    </div>
                    <a
                      className="block wrap-anywhere hover:text-teal hover:underline"
                      href={`mailto:${email}`}
                    >
                      {email}
                    </a>
                    {phone && (
                      <a
                        className="block hover:text-teal hover:underline"
                        href={`tel:${phone.replaceAll(' ', '')}`}
                      >
                        {phone}
                      </a>
                    )}
                    <p>{location}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface rounded-2xl p-6 sm:p-8">
              {form.result?.success ? (
                <div role="status" className="space-y-4">
                  <p className="text-xs font-semibold tracking-[0.16em] text-teal uppercase">
                    Message received
                  </p>
                  <h2 className="font-display text-2xl font-semibold">
                    Thank you.
                  </h2>
                  <p className="text-sm leading-relaxed text-ink/70 dark:text-foam/70">
                    {form.result.message}
                  </p>
                  <p className="rounded-xl border border-line/70 px-4 py-3 text-sm">
                    Reference:{' '}
                    <span className="font-semibold">
                      {form.result.referenceId}
                    </span>
                  </p>
                  <Button type="button" variant="secondary" onClick={form.reset}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <form
                  className="space-y-5"
                  noValidate
                  onSubmit={(event) => {
                    event.preventDefault()
                    void form.submit()
                  }}
                >
                  <TextInput
                    label="Name"
                    name="name"
                    autoComplete="name"
                    value={form.values.name}
                    error={form.errors.name}
                    onChange={(event) =>
                      form.updateField('name', event.target.value)
                    }
                    required
                  />
                  <TextInput
                    label="Email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.values.email}
                    error={form.errors.email}
                    onChange={(event) =>
                      form.updateField('email', event.target.value)
                    }
                    required
                  />
                  <TextInput
                    label="Company"
                    name="company"
                    autoComplete="organization"
                    value={form.values.company ?? ''}
                    error={form.errors.company}
                    hint="Optional"
                    onChange={(event) =>
                      form.updateField('company', event.target.value)
                    }
                  />
                  <TextInput
                    label="Subject"
                    name="subject"
                    value={form.values.subject}
                    error={form.errors.subject}
                    onChange={(event) =>
                      form.updateField('subject', event.target.value)
                    }
                    required
                  />
                  <TextArea
                    label="Message"
                    name="message"
                    value={form.values.message}
                    error={form.errors.message}
                    hint="Share context, goals, or constraints."
                    onChange={(event) =>
                      form.updateField('message', event.target.value)
                    }
                    required
                  />

                  {form.submitError ? (
                    <p role="alert" className="text-sm text-amber">
                      {form.submitError}
                    </p>
                  ) : null}

                  <Button
                    type="submit"
                    className="w-full sm:w-auto"
                    disabled={form.submitting}
                  >
                    {form.submitting ? 'Sending…' : 'Send message'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
