import type { ContactPayload, ContactResult, ServiceResult } from '@core/types'
import { delay } from '@core/utils/async'
import {
  hasFieldErrors,
  validateContactForm,
} from '@core/validation/contact'

function createReferenceId(): string {
  const stamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `MPK-${stamp}-${random}`
}

/**
 * Simulated contact submission.
 * Swap this implementation for a real API endpoint later.
 */
async function submitContact(
  payload: ContactPayload,
): Promise<ServiceResult<ContactResult>> {
  const errors = validateContactForm(payload)
  if (hasFieldErrors(errors)) {
    return {
      data: {
        success: false,
        referenceId: '',
        message: 'Validation failed. Please review the form fields.',
      },
      error: 'Validation failed.',
    }
  }

  await delay(650)

  return {
    data: {
      success: true,
      referenceId: createReferenceId(),
      message:
        'Thanks for reaching out. Your message has been received and will be reviewed shortly.',
    },
    error: null,
  }
}

export const contactService = {
  submitContact,
}
