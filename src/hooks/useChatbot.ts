import { useCallback, useEffect, useState } from 'react'
import type { ChatMessage } from '@core/types'
import { chatService } from '@core/services'

function createUserMessage(content: string): ChatMessage {
  return {
    id: `user-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    role: 'user',
    content,
    createdAt: new Date().toISOString(),
  }
}

export function useChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function boot() {
      const [welcome, tips] = await Promise.all([
        chatService.getWelcomeMessage(),
        chatService.getSuggestions(),
      ])
      if (cancelled) return

      if (welcome.data) setMessages([welcome.data])
      if (tips.data) setSuggestions(tips.data)
      setReady(true)
    }

    void boot()
    return () => {
      cancelled = true
    }
  }, [])

  const send = useCallback(async (raw?: string) => {
    const text = (raw ?? input).trim()
    if (!text || sending) return

    setError(null)
    setSending(true)
    setInput('')
    setMessages((prev) => [...prev, createUserMessage(text)])

    try {
      const result = await chatService.ask(text)
      if (result.error || !result.data) {
        setError(result.error ?? 'Unable to reply right now.')
        return
      }
      setMessages((prev) => [...prev, result.data!.message])
      if (result.data.suggestions.length > 0) {
        setSuggestions(result.data.suggestions)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reply right now.')
    } finally {
      setSending(false)
    }
  }, [input, sending])

  const reset = useCallback(async () => {
    setError(null)
    setSending(false)
    setInput('')
    const welcome = await chatService.getWelcomeMessage()
    setMessages(welcome.data ? [welcome.data] : [])
  }, [])

  return {
    messages,
    suggestions,
    input,
    setInput,
    sending,
    error,
    ready,
    send,
    reset,
  }
}
