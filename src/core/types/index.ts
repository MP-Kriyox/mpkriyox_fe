/** Platform-agnostic domain types — reusable by web and future React Native apps. */

export type ProductStatus = 'live' | 'beta' | 'coming-soon' | 'in-development'

export interface ProductHighlight {
  title: string
  description: string
}

export interface Product {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  longDescription: string
  status: ProductStatus
  category: string
  highlights: ProductHighlight[]
  capabilities: string[]
  techFocus: string[]
}

export interface Capability {
  id: string
  slug: string
  name: string
  summary: string
  description: string
  outcomes: string[]
  relatedProductSlugs: string[]
}

export interface ApproachStep {
  id: string
  order: number
  title: string
  description: string
}

export interface ValueProposition {
  id: string
  title: string
  description: string
}

export interface CompanyInfo {
  legalName: string
  shortName: string
  tagline: string
  mission: string
  vision: string
  about: string
  focusAreas: string[]
  email: string
  locationLabel: string
}

export interface ContactPayload {
  name: string
  email: string
  company?: string
  subject: string
  message: string
}

export interface ContactResult {
  success: boolean
  referenceId: string
  message: string
}

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error'

export interface ServiceResult<T> {
  data: T | null
  error: string | null
}

export type ChatRole = 'user' | 'assistant' | 'system'

export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
  createdAt: string
}

export interface ChatKnowledgeEntry {
  id: string
  title: string
  keywords: string[]
  answer: string
  links?: Array<{ label: string; href: string }>
}

export interface ChatReply {
  message: ChatMessage
  matchedEntryId: string | null
  suggestions: string[]
}
