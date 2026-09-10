import { useEffect, useId, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '@core/utils/format'
import { AccentColorPicker } from '@/components/ui/AccentColorPicker'
import { Button } from '@/components/ui/Button'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const menuId = useId()
  const [menuPath, setMenuPath] = useState(location.pathname)

  if (menuPath !== location.pathname) {
    setMenuPath(location.pathname)
    if (open) setOpen(false)
  }

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-foam/80 backdrop-blur-xl dark:bg-ink/75">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.25rem] sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="group flex min-w-0 items-center gap-3"
          aria-label="MP Kriyox home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-sm font-bold tracking-tight text-teal-bright dark:bg-slate-panel">
            MP
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-base font-semibold tracking-tight sm:text-lg">
              MP Kriyox
            </span>
            <span className="hidden text-[11px] tracking-[0.14em] text-ink/45 uppercase sm:block dark:text-foam/45">
              Pvt Ltd
            </span>
          </span>
        </NavLink>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition',
                  isActive
                    ? 'bg-teal/10 text-teal-deep dark:text-teal-bright'
                    : 'text-ink/65 hover:bg-black/5 hover:text-ink dark:text-foam/65 dark:hover:bg-white/5 dark:hover:text-foam',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AccentColorPicker />

          <Button
            to="/contact"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Talk to us
          </Button>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/50 lg:hidden dark:bg-ink-soft/60"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div
        id={menuId}
        className={cn(
          'border-t border-line/70 bg-foam/95 lg:hidden dark:bg-ink/95',
          open ? 'block' : 'hidden',
        )}
      >
        <nav
          className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
          aria-label="Mobile"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-4 py-3 text-base font-medium',
                  isActive
                    ? 'bg-teal/10 text-teal-deep dark:text-teal-bright'
                    : 'text-ink/75 dark:text-foam/75',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Button to="/contact" className="mt-2 w-full">
            Talk to us
          </Button>
        </nav>
      </div>
    </header>
  )
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}
