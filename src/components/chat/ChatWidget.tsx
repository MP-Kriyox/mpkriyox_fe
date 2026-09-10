import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useChatbot } from '@/hooks/useChatbot'
import { cn } from '@core/utils/format'

function renderContent(content: string) {
  const lines = content.split('\n')
  return lines.map((line, index) => {
    const linkMatch = line.match(/^•\s(.+?):\s(\/.+)$/)
    if (linkMatch) {
      const [, label, href] = linkMatch
      return (
        <p key={`${href}-${index}`} className="mt-1">
          •{' '}
          <Link
            to={href}
            className="font-semibold text-teal-deep underline-offset-2 hover:underline dark:text-teal-bright"
          >
            {label}
          </Link>
        </p>
      )
    }
    if (!line) return <br key={`br-${index}`} />
    return (
      <p key={`line-${index}`} className={index === 0 ? undefined : 'mt-1'}>
        {line}
      </p>
    )
  })
}

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const chat = useChatbot()

  useEffect(() => {
    if (!open) return
    const node = listRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [chat.messages, chat.sending, open])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-[80] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open ? (
        <section
          id={panelId}
          aria-label="MP Kriyox assistant"
          className="chat-glass pointer-events-auto relative flex h-[min(36rem,calc(100dvh-6.5rem))] w-[min(26rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.75rem] reveal"
        >
          <div className="chat-glass-glow" aria-hidden />
          <div className="chat-glass-glow chat-glass-glow-secondary" aria-hidden />

          <header className="relative z-10 flex items-start justify-between gap-3 border-b border-white/20 px-4 py-3 dark:border-white/10">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal/20 backdrop-blur-md">
                <MiniRobot />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-ink dark:text-foam">
                  MP Kriyox Assistant
                </p>
                <p className="mt-0.5 text-xs text-ink/55 dark:text-foam/55">
                  Glass chat · page stays visible behind
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                className="rounded-lg px-2 py-1 text-xs font-semibold text-ink/60 transition hover:bg-white/25 hover:text-ink dark:text-foam/60 dark:hover:bg-white/10 dark:hover:text-foam"
                onClick={() => void chat.reset()}
              >
                Reset
              </button>
              <button
                type="button"
                className="rounded-lg px-2 py-1 text-xs font-semibold text-ink/60 transition hover:bg-white/25 hover:text-ink dark:text-foam/60 dark:hover:bg-white/10 dark:hover:text-foam"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
          </header>

          <div
            ref={listRef}
            className="relative z-10 flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {chat.messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  'max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed backdrop-blur-md',
                  message.role === 'user'
                    ? 'ml-auto bg-teal/55 text-white shadow-[0_8px_24px_-12px_rgba(15,143,134,0.45)]'
                    : 'mr-auto border border-white/20 bg-white/10 text-ink dark:border-white/10 dark:bg-white/5 dark:text-foam',
                )}
              >
                {message.role === 'assistant'
                  ? renderContent(message.content)
                  : message.content}
              </div>
            ))}
            {chat.sending ? (
              <p className="mr-auto rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs text-ink/60 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-foam/60">
                Thinking…
              </p>
            ) : null}
            {chat.error ? (
              <p role="alert" className="text-xs text-amber">
                {chat.error}
              </p>
            ) : null}
          </div>

          {chat.suggestions.length > 0 ? (
            <div className="relative z-10 flex flex-wrap gap-2 border-t border-white/20 px-4 py-3 dark:border-white/10">
              {chat.suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-ink/80 backdrop-blur-md transition hover:border-teal/50 hover:bg-teal/10 hover:text-teal-deep dark:border-white/10 dark:bg-white/5 dark:text-foam/80 dark:hover:text-teal-bright"
                  disabled={chat.sending}
                  onClick={() => void chat.send(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          ) : null}

          <form
            className="relative z-10 flex items-center gap-2 border-t border-white/20 p-3 dark:border-white/10"
            onSubmit={(event) => {
              event.preventDefault()
              void chat.send()
            }}
          >
            <label className="sr-only" htmlFor="chat-input">
              Message
            </label>
            <input
              ref={inputRef}
              id="chat-input"
              value={chat.input}
              onChange={(event) => chat.setInput(event.target.value)}
              placeholder={chat.ready ? 'Ask about MP Kriyox…' : 'Loading…'}
              disabled={!chat.ready || chat.sending}
              className="h-11 flex-1 rounded-xl border border-white/20 bg-white/10 px-3 text-sm text-ink outline-none backdrop-blur-md placeholder:text-ink/40 focus:border-teal/60 dark:border-white/10 dark:bg-white/5 dark:text-foam dark:placeholder:text-foam/40"
            />
            <button
              type="submit"
              disabled={!chat.ready || chat.sending || !chat.input.trim()}
              className="h-11 rounded-xl bg-teal/70 px-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-teal-deep disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        className={cn(
          'pointer-events-auto group relative inline-flex h-16 w-16 items-center justify-center rounded-full transition duration-300',
          'bg-gradient-to-br from-teal-bright to-teal-deep text-white shadow-[var(--shadow-glow)]',
          'hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-foam',
          open && 'ring-2 ring-white/40',
        )}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? 'Close chatbot' : 'Open MP Kriyox robot assistant'}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 transition group-hover:opacity-100" />
        <span className="absolute -inset-1 -z-10 animate-[pulse-soft_2.8s_ease-in-out_infinite] rounded-full bg-teal/30 blur-md" />
        {open ? <CloseGlyph /> : <RobotIcon />}
      </button>
    </div>
  )
}

function MiniRobot() {
  return (
    <svg width="22" height="22" viewBox="0 0 64 64" fill="none" aria-hidden>
      <rect x="14" y="20" width="36" height="28" rx="10" fill="currentColor" className="text-teal" />
      <circle cx="26.5" cy="33" r="3" fill="#5EEAD4" />
      <circle cx="37.5" cy="33" r="3" fill="#5EEAD4" />
      <rect x="29" y="10" width="6" height="10" rx="3" fill="currentColor" className="text-teal-bright" />
    </svg>
  )
}

function RobotIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
      className="relative drop-shadow-sm"
    >
      <rect x="14" y="20" width="36" height="28" rx="10" fill="white" fillOpacity="0.95" />
      <rect x="20" y="26" width="24" height="14" rx="7" fill="#0B6F68" />
      <circle cx="26.5" cy="33" r="3.2" fill="#5EEAD4" />
      <circle cx="37.5" cy="33" r="3.2" fill="#5EEAD4" />
      <circle cx="26.5" cy="33" r="1.2" fill="#07111F" />
      <circle cx="37.5" cy="33" r="1.2" fill="#07111F" />
      <path
        d="M28 39.5c1.4 1.2 6.6 1.2 8 0"
        stroke="#5EEAD4"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="29" y="10" width="6" height="10" rx="3" fill="white" fillOpacity="0.95" />
      <circle cx="32" cy="9" r="3.2" fill="#5EEAD4" />
      <rect x="8" y="28" width="6" height="12" rx="3" fill="white" fillOpacity="0.9" />
      <rect x="50" y="28" width="6" height="12" rx="3" fill="white" fillOpacity="0.9" />
      <rect x="22" y="48" width="8" height="6" rx="3" fill="white" fillOpacity="0.9" />
      <rect x="34" y="48" width="8" height="6" rx="3" fill="white" fillOpacity="0.9" />
    </svg>
  )
}

function CloseGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}
