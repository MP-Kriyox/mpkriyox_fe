import type { ContactPayload } from '@core/types'

export interface FieldErrors {
  [key: string]: string | undefined
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContactForm(payload: ContactPayload): FieldErrors {
  const errors: FieldErrors = {}

  if (!payload.name.trim()) {
    errors.name = 'Name is required.'
  } else if (payload.name.trim().length < 2) {
    errors.name = 'Enter at least 2 characters.'
  }

  if (!payload.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(payload.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!payload.subject.trim()) {
    errors.subject = 'Subject is required.'
  } else if (payload.subject.trim().length < 3) {
    errors.subject = 'Enter a clearer subject.'
  }

  if (!payload.message.trim()) {
    errors.message = 'Message is required.'
  } else if (payload.message.trim().length < 20) {
    errors.message = 'Please share a bit more detail (20+ characters).'
  } else if (payload.message.trim().length > 2000) {
    errors.message = 'Message must be under 2000 characters.'
  }

  if (payload.company && payload.company.trim().length > 120) {
    errors.company = 'Company name is too long.'
  }

  return errors
}

export function hasFieldErrors(errors: FieldErrors): boolean {
  return Object.values(errors).some(Boolean)
}
