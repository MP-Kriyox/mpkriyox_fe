import { GlowCursor } from '@/components/effects/GlowCursor'
import { rgbToHex } from '@/theme/accentColor'
import { useAccentColor } from '@/theme/useAccentColor'
import type { ReactNode } from 'react'

/**
 * Site-wide GlowCursor theme effect.
 * Colors follow the live accent theme picker.
 */
export function SiteGlowCursor({ children }: { children: ReactNode }) {
  const { color } = useAccentColor()
  const primary = rgbToHex(color)
  const secondary = rgbToHex({
    r: Math.min(255, Math.round(color.r * 0.55 + 120)),
    g: Math.min(255, Math.round(color.g * 0.45 + 80)),
    b: Math.min(255, Math.round(color.b * 0.75 + 160)),
  })

  return (
    <GlowCursor
      className="glow-cursor--site"
      color={primary}
      secondaryColor={secondary}
      trailLength={40}
      trailWidth={8}
      trailTaper={0.8}
      followSpeed={0.16}
      glowIntensity={1.9}
      glowSpread={1.2}
      hotspot={0.65}
      brightness={1.25}
      opacity={0.9}
      pulseSpeed={1.1}
      noiseStrength={0.035}
      idleFade
      idleTimeout={700}
      fadeDuration={900}
      blendMode="screen"
      maxDevicePixelRatio={1.5}
    >
      {children}
    </GlowCursor>
  )
}
