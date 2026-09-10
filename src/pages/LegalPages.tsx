import { Seo } from '@/components/seo/Seo'
import { Container } from '@/components/ui/Section'
import { Link } from 'react-router-dom'

export function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Privacy Policy for MP Kriyox Pvt Ltd website and contact communications."
        path="/privacy"
      />
      <LegalPage
        title="Privacy Policy"
        updated="September 9, 2026"
        sections={[
          {
            heading: 'Overview',
            body: 'This Privacy Policy explains how MP Kriyox Pvt Ltd (“MP Kriyox”, “we”, “us”) handles information collected through this website and related contact forms. We aim to collect only what is needed to respond to inquiries and operate the site.',
          },
          {
            heading: 'Information we collect',
            body: 'When you use the contact form, we receive the details you submit such as name, email address, optional company name, subject, and message. Technical logs typical of website hosting (for example IP address, browser type, and request timestamps) may also be processed by infrastructure providers.',
          },
          {
            heading: 'How we use information',
            body: 'Contact details are used to respond to your message, understand your inquiry, and improve our communication process. We do not sell personal information.',
          },
          {
            heading: 'Cookies and local storage',
            body: 'This site may store a site-theme color preference (RGB values) in local storage so your selected theme can be restored on later visits. Choosing a darker color applies a dark layout; a lighter color applies a light layout. If a progressive web app service worker is active, it may cache static assets for performance. We do not use advertising trackers on this marketing site.',
          },
          {
            heading: 'Data retention',
            body: 'Inquiry messages are retained only as long as needed to respond and maintain basic business records, unless a longer period is required by law.',
          },
          {
            heading: 'Your choices',
            body: 'You may contact us to request access, correction, or deletion of personal information you have submitted through this website, subject to applicable law.',
          },
          {
            heading: 'Contact',
            body: 'For privacy questions, email hello@mpkriyox.com.',
          },
        ]}
      />
    </>
  )
}

export function TermsPage() {
  return (
    <>
      <Seo
        title="Terms of Use"
        description="Terms of Use for the MP Kriyox Pvt Ltd website."
        path="/terms"
      />
      <LegalPage
        title="Terms of Use"
        updated="September 9, 2026"
        sections={[
          {
            heading: 'Acceptance',
            body: 'By accessing this website, you agree to these Terms of Use. If you do not agree, please do not use the site.',
          },
          {
            heading: 'Site purpose',
            body: 'This website provides information about MP Kriyox Pvt Ltd, our focus areas, and products in development. Content is informational and may change as products evolve.',
          },
          {
            heading: 'No professional advice',
            body: 'Nothing on this site constitutes legal, financial, or other professional advice. Product descriptions may refer to systems that are in development or coming soon.',
          },
          {
            heading: 'Intellectual property',
            body: 'Site content, branding, and materials are owned by MP Kriyox Pvt Ltd unless otherwise stated. You may not copy or reuse materials for commercial purposes without permission.',
          },
          {
            heading: 'Acceptable use',
            body: 'You agree not to misuse the site, attempt unauthorized access, disrupt services, or submit unlawful or harmful content through forms.',
          },
          {
            heading: 'Disclaimer',
            body: 'The site is provided “as is” without warranties of any kind. To the fullest extent permitted by law, MP Kriyox is not liable for damages arising from use of the site.',
          },
          {
            heading: 'Changes',
            body: 'We may update these terms from time to time. Continued use of the site after changes constitutes acceptance of the updated terms.',
          },
          {
            heading: 'Contact',
            body: 'Questions about these terms can be sent to hello@mpkriyox.com.',
          },
        ]}
      />
    </>
  )
}

function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string
  updated: string
  sections: Array<{ heading: string; body: string }>
}) {
  return (
    <section className="pt-12 pb-20 sm:pt-16">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
          Legal
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
          {title}
        </h1>
        <p className="mt-3 text-sm text-ink/55 dark:text-foam/55">
          Last updated: {updated}
        </p>
        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <article key={section.heading}>
              <h2 className="font-display text-xl font-semibold">
                {section.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base dark:text-foam/70">
                {section.body}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-12 text-sm">
          <Link
            to="/contact"
            className="font-semibold text-teal-deep dark:text-teal-bright"
          >
            Contact us →
          </Link>
        </p>
      </Container>
    </section>
  )
}
