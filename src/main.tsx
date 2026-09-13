import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from '@/app/App'
import './index.css'

/**
 * Dark shell + MoltenMetal palette so the effect reads like React Bits
 * (filaments on dark), not washed out on white.
 */
function applyMoltenPalette() {
  const root = document.documentElement
  root.classList.add('dark')
  root.dataset.theme = 'dark'
  root.style.colorScheme = 'dark'

  root.style.setProperty('--color-ink', '#07060f')
  root.style.setProperty('--color-ink-soft', '#0f0c1c')
  root.style.setProperty('--color-slate-panel', '#17122a')
  root.style.setProperty('--color-foam', '#f4f0ff')
  root.style.setProperty('--color-mist', '#1a1430')
  root.style.setProperty('--color-mist-deep', '#221a3d')
  root.style.setProperty('--color-teal', '#5227FF')
  root.style.setProperty('--color-teal-bright', '#FF9FFC')
  root.style.setProperty('--color-teal-deep', '#3B1AB8')
  root.style.setProperty(
    '--color-line',
    'color-mix(in oklab, #f4f0ff 16%, transparent)',
  )
  root.style.setProperty(
    '--color-line-strong',
    'color-mix(in oklab, #f4f0ff 28%, transparent)',
  )
  root.style.setProperty(
    '--surface-bg',
    'color-mix(in oklab, #17122a 78%, transparent)',
  )
  root.style.setProperty(
    '--surface-border',
    'color-mix(in oklab, #f4f0ff 14%, transparent)',
  )
  root.style.setProperty('--shell-gradient-start', '#05040a')
  root.style.setProperty('--shell-gradient-end', '#0c0818')
  root.style.setProperty(
    '--shell-glow-primary',
    'color-mix(in oklab, #5227FF 28%, transparent)',
  )
  root.style.setProperty(
    '--shell-glow-secondary',
    'color-mix(in oklab, #FF9FFC 16%, transparent)',
  )
  root.style.setProperty(
    '--grid-line',
    'color-mix(in oklab, #f4f0ff 10%, transparent)',
  )
  root.style.setProperty('--body-text', '#f4f0ff')
  root.style.setProperty(
    '--shimmer-color',
    'color-mix(in oklab, #FF9FFC 40%, transparent)',
  )
  root.style.setProperty(
    '--shadow-soft',
    '0 18px 50px -28px color-mix(in oklab, #000 70%, transparent)',
  )
  root.style.setProperty(
    '--shadow-glow',
    '0 0 0 1px color-mix(in oklab, #FF9FFC 22%, transparent), 0 20px 60px -30px color-mix(in oklab, #5227FF 55%, transparent)',
  )

  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme instanceof HTMLMetaElement) {
    metaTheme.content = '#05040a'
  }
}

applyMoltenPalette()

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
