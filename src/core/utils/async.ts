/**
 * Lightweight async delay to simulate network latency in the mock layer.
 * Replace mock services with REST/GraphQL implementations without changing UI.
 */
export function delay(ms = 280): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'NotFoundError'
  }
}
