import type { ChatKnowledgeEntry } from '@core/types'
import { capabilities, companyInfo, products } from '@core/data/mock'

const productBlurb = products
  .map(
    (product) =>
      `• ${product.name} (${product.status.replace('-', ' ')}): ${product.tagline} — ${product.description}`,
  )
  .join('\n')

const capabilityBlurb = capabilities
  .map((capability) => `• ${capability.name}: ${capability.summary}`)
  .join('\n')

/**
 * Local knowledge base for the on-site assistant.
 * No external LLM or API account required.
 */
export const chatKnowledge: ChatKnowledgeEntry[] = [
  {
    id: 'kb-hello',
    title: 'Greeting',
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good evening', 'namaste'],
    answer:
      `Hello — I’m the MP Kriyox assistant. I can help with who we are, what we build, our products, capabilities, and how to get in touch.\n\nAsk me something like “What do you build?” or “How can I contact you?”`,
    links: [
      { label: 'About', href: '/about' },
      { label: 'Products', href: '/products' },
    ],
  },
  {
    id: 'kb-about',
    title: 'About the company',
    keywords: [
      'about',
      'who are you',
      'company',
      'mp kriyox',
      'kriyox',
      'what is',
      'mission',
      'vision',
    ],
    answer: `${companyInfo.about}\n\nMission: ${companyInfo.mission}\n\nVision: ${companyInfo.vision}`,
    links: [{ label: 'About page', href: '/about' }],
  },
  {
    id: 'kb-what-we-do',
    title: 'What we do',
    keywords: [
      'what do you do',
      'what we do',
      'services',
      'offer',
      'build',
      'focus',
      'work',
    ],
    answer: `${companyInfo.shortName} focuses on:\n${companyInfo.focusAreas
      .map((area) => `• ${area}`)
      .join('\n')}\n\nTagline: ${companyInfo.tagline}`,
    links: [
      { label: 'Capabilities', href: '/capabilities' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    id: 'kb-products',
    title: 'Products',
    keywords: [
      'product',
      'products',
      'saas',
      'nexus',
      'signaldesk',
      'forgekit',
      'coming soon',
      'roadmap',
    ],
    answer: `Here are our current product efforts:\n${productBlurb}\n\nStatus is shown transparently — several items are in development or coming soon.`,
    links: [{ label: 'Browse products', href: '/products' }],
  },
  {
    id: 'kb-capabilities',
    title: 'Capabilities',
    keywords: [
      'capability',
      'capabilities',
      'in-house',
      'platform',
      'engineering',
      'web',
      'api',
    ],
    answer: `Our technology capabilities:\n${capabilityBlurb}`,
    links: [{ label: 'Capabilities page', href: '/capabilities' }],
  },
  {
    id: 'kb-contact',
    title: 'Contact',
    keywords: [
      'contact',
      'email',
      'reach',
      'talk',
      'hello',
      'support',
      'get in touch',
      'phone',
    ],
    answer: `You can reach ${companyInfo.legalName} at ${companyInfo.email}.\nLocation: ${companyInfo.locationLabel}.\n\nPrefer a form? Use the Contact page and we’ll respond with next steps.`,
    links: [{ label: 'Contact form', href: '/contact' }],
  },
  {
    id: 'kb-location',
    title: 'Location',
    keywords: ['location', 'where', 'india', 'office', 'based'],
    answer: `${companyInfo.legalName} is based in ${companyInfo.locationLabel}. For conversations, email ${companyInfo.email}.`,
    links: [{ label: 'Contact', href: '/contact' }],
  },
  {
    id: 'kb-privacy',
    title: 'Privacy & terms',
    keywords: ['privacy', 'terms', 'legal', 'policy', 'data'],
    answer:
      'You can review our Privacy Policy and Terms of Use from the footer links. The marketing site keeps data collection minimal — mainly what you submit through the contact form.',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
    ],
  },
  {
    id: 'kb-chatbot',
    title: 'About this assistant',
    keywords: ['bot', 'chatbot', 'assistant', 'ai', 'llm', 'model', 'openai'],
    answer:
      'This assistant runs fully on-site with open, local matching against MP Kriyox knowledge — no LLM API account or paid cloud model is required. For richer generative answers later, you can optionally plug in a self-hosted model (for example Ollama) without changing the chat UI.',
  },
]

export const chatSuggestions = [
  'What does MP Kriyox do?',
  'Tell me about your products',
  'What are your capabilities?',
  'How can I contact you?',
]
