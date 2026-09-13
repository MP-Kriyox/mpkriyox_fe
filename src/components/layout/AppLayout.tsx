import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { ChatWidget } from '@/components/chat/ChatWidget'
import { SiteGlowCursor } from '@/components/effects/SiteGlowCursor'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'

export function AppLayout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

    const main = document.getElementById('main-content')
    if (main) {
      main.focus({ preventScroll: true })
    }
  }, [location.pathname])

  return (
    <SiteGlowCursor>
      <div className="site-shell flex min-h-dvh flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-teal focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 outline-none"
        >
          <Outlet />
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </SiteGlowCursor>
  )
}
