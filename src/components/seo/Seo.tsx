import { useEffect } from 'react'

interface SeoProps {
  title: string
  description: string
  path?: string
}

const SITE = 'MP Kriyox Pvt Ltd'

export function Seo({ title, description, path = '/' }: SeoProps) {
  useEffect(() => {
    const fullTitle = title === SITE ? title : `${title} · ${SITE}`
    document.title = fullTitle

    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)

    const canonical = document.querySelector('link[rel="canonical"]')
    const href = `${window.location.origin}${path}`
    if (canonical instanceof HTMLLinkElement) {
      canonical.href = href
    } else {
      const link = document.createElement('link')
      link.rel = 'canonical'
      link.href = href
      document.head.appendChild(link)
    }
  }, [title, description, path])

  return null
}

function upsertMeta(
  attr: 'name' | 'property',
  key: string,
  content: string,
) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!(el instanceof HTMLMetaElement)) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}
