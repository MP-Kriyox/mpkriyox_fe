export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export function formatProductStatus(status: string): string {
  switch (status) {
    case 'live':
      return 'Live'
    case 'beta':
      return 'Beta'
    case 'coming-soon':
      return 'Coming Soon'
    case 'in-development':
      return 'In Development'
    default:
      return status
  }
}
