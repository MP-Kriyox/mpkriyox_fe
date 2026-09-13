export interface RgbColor {
  r: number
  g: number
  b: number
}

export interface HslColor {
  h: number
  s: number
  l: number
}

/** Default theme seed — React Bits MoltenMetal color1. */
export const DEFAULT_THEME_COLOR: RgbColor = { r: 82, g: 39, b: 255 }

export function clampChannel(value: number): number {
  if (Number.isNaN(value)) return 0
  return Math.min(255, Math.max(0, Math.round(value)))
}

export function normalizeRgb(color: Partial<RgbColor>): RgbColor {
  return {
    r: clampChannel(color.r ?? 0),
    g: clampChannel(color.g ?? 0),
    b: clampChannel(color.b ?? 0),
  }
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  return `#${[r, g, b]
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')}`
}

export function hexToRgb(hex: string): RgbColor | null {
  const cleaned = hex.trim().replace('#', '')
  if (!/^[0-9a-fA-F]{6}$/.test(cleaned)) return null
  return {
    r: Number.parseInt(cleaned.slice(0, 2), 16),
    g: Number.parseInt(cleaned.slice(2, 4), 16),
    b: Number.parseInt(cleaned.slice(4, 6), 16),
  }
}

export function rgbToHsl({ r, g, b }: RgbColor): HslColor {
  const rd = r / 255
  const gd = g / 255
  const bd = b / 255
  const max = Math.max(rd, gd, bd)
  const min = Math.min(rd, gd, bd)
  const delta = max - min
  let h = 0
  const l = (max + min) / 2
  const s =
    delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1))

  if (delta !== 0) {
    switch (max) {
      case rd:
        h = ((gd - bd) / delta) % 6
        break
      case gd:
        h = (bd - rd) / delta + 2
        break
      default:
        h = (rd - gd) / delta + 4
    }
    h *= 60
    if (h < 0) h += 360
  }

  return { h, s, l }
}

export function hslToRgb({ h, s, l }: HslColor): RgbColor {
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  let rd = 0
  let gd = 0
  let bd = 0

  if (h < 60) [rd, gd, bd] = [c, x, 0]
  else if (h < 120) [rd, gd, bd] = [x, c, 0]
  else if (h < 180) [rd, gd, bd] = [0, c, x]
  else if (h < 240) [rd, gd, bd] = [0, x, c]
  else if (h < 300) [rd, gd, bd] = [x, 0, c]
  else [rd, gd, bd] = [c, 0, x]

  return {
    r: clampChannel((rd + m) * 255),
    g: clampChannel((gd + m) * 255),
    b: clampChannel((bd + m) * 255),
  }
}

export function relativeLuminance({ r, g, b }: RgbColor): number {
  const channel = (value: number) => {
    const v = value / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return (
    0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
  )
}

function mixRgb(from: RgbColor, to: RgbColor, amount: number): RgbColor {
  return {
    r: clampChannel(from.r + (to.r - from.r) * amount),
    g: clampChannel(from.g + (to.g - from.g) * amount),
    b: clampChannel(from.b + (to.b - from.b) * amount),
  }
}

function withAlpha(hex: string, alpha: number): string {
  return `color-mix(in oklab, ${hex} ${Math.round(alpha * 100)}%, transparent)`
}

/**
 * Build a full-site palette from one seed color.
 * Dark seeds → dark theme layout; light seeds → light theme layout.
 */
export function deriveSiteTheme(seedInput: RgbColor) {
  const seed = normalizeRgb(seedInput)
  const { h, s } = rgbToHsl(seed)
  const sat = Math.min(0.72, Math.max(0.18, s || 0.35))
  const lum = relativeLuminance(seed)
  const mode: 'light' | 'dark' = lum < 0.42 ? 'dark' : 'light'

  const accent = hslToRgb({
    h,
    s: Math.min(0.78, sat + 0.12),
    l: mode === 'dark' ? 0.58 : 0.42,
  })
  const accentBright = mixRgb(accent, { r: 255, g: 255, b: 255 }, 0.28)
  const accentDeep = mixRgb(accent, { r: 0, g: 0, b: 0 }, 0.28)

  if (mode === 'dark') {
    const ink = hslToRgb({ h, s: Math.min(0.45, sat), l: 0.08 })
    const inkSoft = hslToRgb({ h, s: Math.min(0.4, sat), l: 0.12 })
    const slatePanel = hslToRgb({ h, s: Math.min(0.38, sat), l: 0.16 })
    const foam = hslToRgb({ h, s: Math.min(0.2, sat * 0.35), l: 0.95 })
    const mist = hslToRgb({ h, s: Math.min(0.25, sat * 0.4), l: 0.9 })
    const mistDeep = hslToRgb({ h, s: Math.min(0.28, sat * 0.45), l: 0.82 })
    const line = mixRgb(foam, ink, 0.55)

    return {
      mode,
      seed,
      tokens: {
        ink: rgbToHex(ink),
        inkSoft: rgbToHex(inkSoft),
        slatePanel: rgbToHex(slatePanel),
        foam: rgbToHex(foam),
        mist: rgbToHex(mist),
        mistDeep: rgbToHex(mistDeep),
        teal: rgbToHex(accent),
        tealBright: rgbToHex(accentBright),
        tealDeep: rgbToHex(accentDeep),
        line: withAlpha(rgbToHex(line), 0.35),
        lineStrong: withAlpha(rgbToHex(line), 0.55),
        surfaceBg: withAlpha(rgbToHex(slatePanel), 0.78),
        surfaceBorder: withAlpha(rgbToHex(foam), 0.16),
        shellStart: rgbToHex(ink),
        shellEnd: rgbToHex(inkSoft),
        shellGlowPrimary: withAlpha(rgbToHex(accentBright), 0.18),
        shellGlowSecondary: withAlpha(rgbToHex(accentDeep), 0.16),
        gridLine: withAlpha(rgbToHex(foam), 0.12),
        bodyText: rgbToHex(foam),
        shimmer: withAlpha(rgbToHex(accentBright), 0.35),
        shadowSoft: `0 18px 50px -28px ${withAlpha(rgbToHex(ink), 0.7)}`,
        shadowGlow: `0 0 0 1px ${withAlpha(rgbToHex(accentBright), 0.25)}, 0 20px 60px -30px ${withAlpha(rgbToHex(accent), 0.55)}`,
      },
    }
  }

  const foam = hslToRgb({ h, s: Math.min(0.22, sat * 0.35), l: 0.97 })
  const mist = hslToRgb({ h, s: Math.min(0.2, sat * 0.3), l: 0.93 })
  const mistDeep = hslToRgb({ h, s: Math.min(0.24, sat * 0.35), l: 0.86 })
  const ink = hslToRgb({ h, s: Math.min(0.5, sat + 0.05), l: 0.1 })
  const inkSoft = hslToRgb({ h, s: Math.min(0.45, sat), l: 0.14 })
  const slatePanel = hslToRgb({ h, s: Math.min(0.4, sat), l: 0.18 })
  const line = mixRgb(ink, foam, 0.55)

  return {
    mode,
    seed,
    tokens: {
      ink: rgbToHex(ink),
      inkSoft: rgbToHex(inkSoft),
      slatePanel: rgbToHex(slatePanel),
      foam: rgbToHex(foam),
      mist: rgbToHex(mist),
      mistDeep: rgbToHex(mistDeep),
      teal: rgbToHex(accent),
      tealBright: rgbToHex(accentBright),
      tealDeep: rgbToHex(accentDeep),
      line: withAlpha(rgbToHex(line), 0.35),
      lineStrong: withAlpha(rgbToHex(line), 0.55),
      surfaceBg: withAlpha('#ffffff', 0.78),
      surfaceBorder: withAlpha(rgbToHex(line), 0.28),
      shellStart: rgbToHex(foam),
      shellEnd: rgbToHex(mist),
      shellGlowPrimary: withAlpha(rgbToHex(accentBright), 0.18),
      shellGlowSecondary: withAlpha(rgbToHex(accent), 0.12),
      gridLine: withAlpha(rgbToHex(ink), 0.12),
      bodyText: rgbToHex(ink),
      shimmer: withAlpha(rgbToHex(accentBright), 0.35),
      shadowSoft: `0 18px 50px -28px ${withAlpha(rgbToHex(ink), 0.45)}`,
      shadowGlow: `0 0 0 1px ${withAlpha(rgbToHex(accentBright), 0.25)}, 0 20px 60px -30px ${withAlpha(rgbToHex(accent), 0.55)}`,
    },
  }
}

export function applySiteThemeToDocument(seed: RgbColor) {
  const theme = deriveSiteTheme(seed)
  const root = document.documentElement
  const { tokens, mode } = theme

  root.classList.toggle('dark', mode === 'dark')
  root.dataset.theme = mode
  root.style.colorScheme = mode

  root.style.setProperty('--color-ink', tokens.ink)
  root.style.setProperty('--color-ink-soft', tokens.inkSoft)
  root.style.setProperty('--color-slate-panel', tokens.slatePanel)
  root.style.setProperty('--color-foam', tokens.foam)
  root.style.setProperty('--color-mist', tokens.mist)
  root.style.setProperty('--color-mist-deep', tokens.mistDeep)
  root.style.setProperty('--color-teal', tokens.teal)
  root.style.setProperty('--color-teal-bright', tokens.tealBright)
  root.style.setProperty('--color-teal-deep', tokens.tealDeep)
  root.style.setProperty('--color-line', tokens.line)
  root.style.setProperty('--color-line-strong', tokens.lineStrong)
  root.style.setProperty('--surface-bg', tokens.surfaceBg)
  root.style.setProperty('--surface-border', tokens.surfaceBorder)
  root.style.setProperty('--shell-gradient-start', tokens.shellStart)
  root.style.setProperty('--shell-gradient-end', tokens.shellEnd)
  root.style.setProperty('--shell-glow-primary', tokens.shellGlowPrimary)
  root.style.setProperty('--shell-glow-secondary', tokens.shellGlowSecondary)
  root.style.setProperty('--grid-line', tokens.gridLine)
  root.style.setProperty('--body-text', tokens.bodyText)
  root.style.setProperty('--shimmer-color', tokens.shimmer)
  root.style.setProperty('--shadow-soft', tokens.shadowSoft)
  root.style.setProperty('--shadow-glow', tokens.shadowGlow)

  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme instanceof HTMLMetaElement) {
    metaTheme.content = mode === 'dark' ? tokens.ink : tokens.teal
  }

  return theme
}

/** @deprecated use DEFAULT_THEME_COLOR */
export const DEFAULT_ACCENT = DEFAULT_THEME_COLOR

/** @deprecated use applySiteThemeToDocument */
export const applyAccentToDocument = applySiteThemeToDocument
