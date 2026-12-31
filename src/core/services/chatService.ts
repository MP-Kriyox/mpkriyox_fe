import { chatKnowledge, chatSuggestions } from '@core/data/mock/chatKnowledge'
import type { ChatMessage, ChatReply, ServiceResult } from '@core/types'
import { delay } from '@core/utils/async'

function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim()
}

function scoreEntry(question: string, keywords: string[]): number {
  const q = normalize(question)
  if (!q) return 0

  let score = 0
  for (const keyword of keywords) {
    const key = normalize(keyword)
    if (!key) continue
    if (q === key) score += 8
    else if (q.includes(key)) score += 5
    else {
      const parts = key.split(' ')
      const hitCount = parts.filter((part) => part.length > 2 && q.includes(part)).length
      if (hitCount > 0) score += hitCount
    }
  }
  return score
}

function fallbackAnswer(): string {
  return `I don’t have an exact match for that yet. I can help with:\n• Who MP Kriyox is\n• Products and status\n• Capabilities / services\n• Contact details\n\nOr visit the Contact page and write to mpkriyox@zohomail.in.`
}

/**
 * Local chatbot service — no external LLM API or account required.
 * Swap this later for a self-hosted model endpoint if desired.
 */
async function ask(question: string): Promise<ServiceResult<ChatReply>> {
  const trimmed = question.trim()
  if (!trimmed) {
    return {
      data: null,
      error: 'Please enter a message.',
    }
  }

  await delay(420)

  let bestId: string | null = null
  let bestScore = 0

  for (const entry of chatKnowledge) {
    const score = scoreEntry(trimmed, entry.keywords)
    if (score > bestScore) {
      bestScore = score
      bestId = entry.id
    }
  }

  const matched = bestScore >= 3 ? chatKnowledge.find((item) => item.id === bestId) : undefined
  const content = matched
    ? matched.links?.length
      ? `${matched.answer}\n\nUseful links:\n${matched.links
          .map((link) => `• ${link.label}: ${link.href}`)
          .join('\n')}`
      : matched.answer
    : fallbackAnswer()

  const message: ChatMessage = {
    id: createId('assistant'),
    role: 'assistant',
    content,
    createdAt: new Date().toISOString(),
  }

  return {
    data: {
      message,
      matchedEntryId: matched?.id ?? null,
      suggestions: chatSuggestions,
    },
    error: null,
  }
}

async function getSuggestions(): Promise<ServiceResult<string[]>> {
  await delay(120)
  return { data: chatSuggestions, error: null }
}

async function getWelcomeMessage(): Promise<ServiceResult<ChatMessage>> {
  await delay(80)
  return {
    data: {
      id: createId('assistant'),
      role: 'assistant',
      content:
        'Hi — I’m the MP Kriyox on-site assistant. Ask about our company, products, capabilities, or how to get in touch. No external AI account is required for this chat.',
      createdAt: new Date().toISOString(),
    },
    error: null,
  }
}

export const chatService = {
  ask,
  getSuggestions,
  getWelcomeMessage,
}
