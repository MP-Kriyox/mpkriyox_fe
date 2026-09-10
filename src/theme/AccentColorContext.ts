import { createContext } from 'react'
import type { RgbColor } from '@/theme/accentColor'

export interface AccentColorContextValue {
  color: RgbColor
  setColor: (color: RgbColor) => void
  setChannel: (channel: keyof RgbColor, value: number) => void
  resetColor: () => void
}

export const AccentColorContext = createContext<AccentColorContextValue | null>(
  null,
)
