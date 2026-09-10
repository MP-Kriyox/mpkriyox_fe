import {
  approachSteps,
  companyInfo,
  valuePropositions,
} from '@core/data/mock'
import type {
  ApproachStep,
  CompanyInfo,
  ServiceResult,
  ValueProposition,
} from '@core/types'
import { delay } from '@core/utils/async'

async function getCompanyInfo(): Promise<ServiceResult<CompanyInfo>> {
  await delay(180)
  return { data: companyInfo, error: null }
}

async function getApproachSteps(): Promise<ServiceResult<ApproachStep[]>> {
  await delay(200)
  return { data: approachSteps, error: null }
}

async function getValuePropositions(): Promise<
  ServiceResult<ValueProposition[]>
> {
  await delay(200)
  return { data: valuePropositions, error: null }
}

export const companyService = {
  getCompanyInfo,
  getApproachSteps,
  getValuePropositions,
}
