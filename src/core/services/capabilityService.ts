import { capabilities } from '@core/data/mock'
import type { Capability, ServiceResult } from '@core/types'
import { delay, NotFoundError } from '@core/utils/async'

async function getCapabilities(): Promise<ServiceResult<Capability[]>> {
  await delay()
  return { data: capabilities, error: null }
}

async function getCapabilityBySlug(
  slug: string,
): Promise<ServiceResult<Capability>> {
  await delay()
  const capability = capabilities.find((item) => item.slug === slug)

  if (!capability) {
    return {
      data: null,
      error: new NotFoundError(`Capability not found: ${slug}`).message,
    }
  }

  return { data: capability, error: null }
}

export const capabilityService = {
  getCapabilities,
  getCapabilityBySlug,
}
