import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  applySiteThemeToDocument,
  DEFAULT_THEME_COLOR,
  normalizeRgb,
  type RgbColor,
} from '@/theme/accentColor'
import { AccentColorContext } from '@/theme/AccentColorContext'

const STORAGE_KEY = 'mpkriyox-accent-rgb'

function readStoredColor(): RgbColor {
  if (typeof window === 'undefined') return DEFAULT_THEME_COLOR
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_THEME_COLOR
    const parsed = JSON.parse(raw) as Partial<RgbColor>
    return normalizeRgb(parsed)
  } catch {
    return DEFAULT_THEME_COLOR
  }
}

export function AccentColorProvider({ children }: { children: ReactNode }) {
  const [color, setColorState] = useState<RgbColor>(() => readStoredColor())

  useEffect(() => {
    applySiteThemeToDocument(color)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(color))
  }, [color])

  const setColor = useCallback((next: RgbColor) => {
    setColorState(normalizeRgb(next))
  }, [])

  const setChannel = useCallback((channel: keyof RgbColor, value: number) => {
    setColorState((current) =>
      normalizeRgb({
        ...current,
        [channel]: value,
      }),
    )
  }, [])

  const resetColor = useCallback(() => {
    setColorState(DEFAULT_THEME_COLOR)
  }, [])

  const value = useMemo(
    () => ({ color, setColor, setChannel, resetColor }),
    [color, setColor, setChannel, resetColor],
  )

  return (
    <AccentColorContext.Provider value={value}>
      {children}
    </AccentColorContext.Provider>
  )
}
