import { useEffect, useId, useRef, useState } from 'react'
import {
  deriveSiteTheme,
  hexToRgb,
  rgbToHex,
} from '@/theme/accentColor'
import { useAccentColor } from '@/theme/useAccentColor'

const PRESETS = [
  { label: 'Teal', color: { r: 15, g: 143, b: 134 } },
  { label: 'Ocean', color: { r: 14, g: 116, b: 180 } },
  { label: 'Violet', color: { r: 109, g: 40, b: 217 } },
  { label: 'Rose', color: { r: 190, g: 48, b: 88 } },
  { label: 'Forest', color: { r: 22, g: 101, b: 52 } },
  { label: 'Night', color: { r: 10, g: 17, b: 31 } },
  { label: 'Sand', color: { r: 245, g: 239, b: 230 } },
  { label: 'Snow', color: { r: 248, g: 250, b: 252 } },
]

export function AccentColorPicker() {
  const { color, setColor, setChannel, resetColor } = useAccentColor()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const hex = rgbToHex(color)
  const theme = deriveSiteTheme(color)

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/70 transition hover:border-teal/40 dark:bg-ink-soft/70"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Choose site theme color"
        onClick={() => setOpen((value) => !value)}
      >
        <span
          className="h-5 w-5 rounded-md border border-black/10 shadow-sm"
          style={{ backgroundColor: hex }}
          aria-hidden
        />
      </button>

      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="Live site theme color"
          className="absolute top-[calc(100%+0.5rem)] right-0 z-[70] w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl border border-line bg-foam p-4 shadow-[var(--shadow-soft)] dark:bg-ink-soft"
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
                Site theme
              </p>
              <p className="mt-1 text-xs text-ink/55 dark:text-foam/55">
                Any color — updates the whole site live (
                {theme.mode === 'dark' ? 'dark' : 'light'} mode)
              </p>
            </div>
            <span
              className="h-9 w-9 rounded-xl border border-line"
              style={{ backgroundColor: hex }}
              aria-hidden
            />
          </div>

          <div className="mb-4 grid grid-cols-8 gap-2">
            {PRESETS.map((preset) => {
              const presetHex = rgbToHex(preset.color)
              const selected =
                color.r === preset.color.r &&
                color.g === preset.color.g &&
                color.b === preset.color.b
              return (
                <button
                  key={preset.label}
                  type="button"
                  title={preset.label}
                  aria-label={`${preset.label} theme`}
                  aria-pressed={selected}
                  className="flex items-center justify-center rounded-xl border border-line p-1.5 transition hover:border-teal/50"
                  onClick={() => setColor(preset.color)}
                >
                  <span
                    className="h-6 w-6 rounded-full border border-black/10"
                    style={{ backgroundColor: presetHex }}
                  />
                </button>
              )
            })}
          </div>

          <label className="mb-4 flex items-center gap-3 rounded-xl border border-line bg-white/70 px-3 py-2 dark:bg-ink/40">
            <span className="text-xs font-semibold text-ink/60 dark:text-foam/60">
              Picker
            </span>
            <input
              type="color"
              value={hex}
              aria-label="Site color picker"
              className="h-8 w-full cursor-pointer rounded-md border-0 bg-transparent"
              onChange={(event) => {
                const next = hexToRgb(event.target.value)
                if (next) setColor(next)
              }}
            />
          </label>

          <div className="space-y-3">
            <RgbSlider
              label="R"
              value={color.r}
              onChange={(value) => setChannel('r', value)}
            />
            <RgbSlider
              label="G"
              value={color.g}
              onChange={(value) => setChannel('g', value)}
            />
            <RgbSlider
              label="B"
              value={color.b}
              onChange={(value) => setChannel('b', value)}
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-line/70 pt-3">
            <p className="font-mono text-xs text-ink/60 dark:text-foam/60">
              rgb({color.r}, {color.g}, {color.b})
            </p>
            <button
              type="button"
              className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-teal-deep transition hover:bg-teal/10 dark:text-teal-bright"
              onClick={resetColor}
            >
              Reset
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function RgbSlider({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (value: number) => void
}) {
  const inputId = useId()

  return (
    <div className="grid grid-cols-[1.5rem_1fr_3rem] items-center gap-2">
      <label
        htmlFor={inputId}
        className="text-xs font-bold text-ink/70 dark:text-foam/70"
      >
        {label}
      </label>
      <input
        id={inputId}
        type="range"
        min={0}
        max={255}
        step={1}
        value={value}
        aria-valuemin={0}
        aria-valuemax={255}
        aria-valuenow={value}
        className="h-2 w-full cursor-pointer"
        style={{ accentColor: 'var(--color-teal)' }}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <input
        type="number"
        min={0}
        max={255}
        value={value}
        aria-label={`${label} channel`}
        className="h-8 rounded-lg border border-line bg-white/80 px-1.5 text-center text-xs font-semibold outline-none focus:border-teal dark:bg-ink/50 dark:text-foam"
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  )
}
