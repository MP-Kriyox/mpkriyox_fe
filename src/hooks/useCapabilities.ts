import { useCallback } from 'react'
import { capabilityService } from '@core/services'
import { useAsyncResource } from '@/hooks/useAsyncResource'

export function useCapabilities() {
  return useAsyncResource(
    useCallback(() => capabilityService.getCapabilities(), []),
  )
}
