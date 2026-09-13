import { Link } from 'react-router-dom'
import { useCompanyInfo } from '@/hooks/useCompany'

const footerNav = [
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/contact', label: 'Contact' },
]

const legalNav = [
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Use' },
]

export function Footer() {
  const { data: company } = useCompanyInfo()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line/70 bg-ink text-foam">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">
            {company?.shortName ?? 'MP Kriyox'}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-foam/65">
            {company?.tagline ??
              'Technology Innovation for What Comes Next.'}
          </p>
          <p className="mt-5 text-sm text-foam/55">
            {company?.email ?? 'hello@mpkriyox.com'}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-teal-bright uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-2">
            {footerNav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-foam/70 transition hover:text-teal-bright"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-teal-bright uppercase">
            Legal
          </p>
          <ul className="mt-4 space-y-2">
            {legalNav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-foam/70 transition hover:text-teal-bright"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-foam/45 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {company?.legalName ?? 'MP Kriyox Pvt Ltd'}. All rights
            reserved.
          </p>
          <p>{company?.locationLabel ?? 'India'}</p>
        </div>
      </div>
    </footer>
  )
}
