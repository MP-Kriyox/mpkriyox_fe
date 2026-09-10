import { useCallback, useEffect, useState } from 'react'
import type { AsyncStatus } from '@core/types'

interface UseAsyncResourceResult<T> {
  data: T | null
  status: AsyncStatus
  error: string | null
  reload: () => void
}

/**
 * Generic async resource hook for service-layer calls.
 * UI components should use hooks like this instead of importing mock arrays.
 */
export function useAsyncResource<T>(
  loader: () => Promise<{ data: T | null; error: string | null }>,
  deps: readonly unknown[] = [],
): UseAsyncResourceResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [status, setStatus] = useState<AsyncStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)
  const depKey = JSON.stringify(deps)

  useEffect(() => {
    let cancelled = false

    async function run() {
      setStatus('loading')
      setError(null)

      try {
        const result = await loader()
        if (cancelled) return

        if (result.error) {
          setData(null)
          setError(result.error)
          setStatus('error')
          return
        }

        setData(result.data)
        setStatus('success')
      } catch (err) {
        if (cancelled) return
        setData(null)
        setError(err instanceof Error ? err.message : 'Something went wrong.')
        setStatus('error')
      }
    }

    void run()

    return () => {
      cancelled = true
    }
  }, [tick, depKey, loader])

  const reload = useCallback(() => {
    setTick((value) => value + 1)
  }, [])

  return { data, status, error, reload }
}
