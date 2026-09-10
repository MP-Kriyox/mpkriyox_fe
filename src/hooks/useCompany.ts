import { useCallback } from 'react'
import { companyService } from '@core/services'
import { useAsyncResource } from '@/hooks/useAsyncResource'

export function useCompanyInfo() {
  return useAsyncResource(
    useCallback(() => companyService.getCompanyInfo(), []),
  )
}

export function useApproachSteps() {
  return useAsyncResource(
    useCallback(() => companyService.getApproachSteps(), []),
  )
}

export function useValuePropositions() {
  return useAsyncResource(
    useCallback(() => companyService.getValuePropositions(), []),
  )
}
