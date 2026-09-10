import { useState } from 'react'
import type { ContactPayload, ContactResult } from '@core/types'
import { contactService } from '@core/services'
import {
  hasFieldErrors,
  validateContactForm,
  type FieldErrors,
} from '@core/validation/contact'

const initialPayload: ContactPayload = {
  name: '',
  email: '',
  company: '',
  subject: '',
  message: '',
}

export function useContactForm() {
  const [values, setValues] = useState<ContactPayload>(initialPayload)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<ContactResult | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  function updateField<K extends keyof ContactPayload>(
    key: K,
    value: ContactPayload[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
    setSubmitError(null)
  }

  async function submit() {
    const nextErrors = validateContactForm(values)
    setErrors(nextErrors)

    if (hasFieldErrors(nextErrors)) {
      return
    }

    setSubmitting(true)
    setSubmitError(null)
    setResult(null)

    try {
      const response = await contactService.submitContact(values)
      if (response.error || !response.data?.success) {
        setSubmitError(
          response.error ?? response.data?.message ?? 'Unable to send your message.',
        )
        return
      }
      setResult(response.data)
      setValues(initialPayload)
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to send your message.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  function reset() {
    setValues(initialPayload)
    setErrors({})
    setResult(null)
    setSubmitError(null)
  }

  return {
    values,
    errors,
    submitting,
    result,
    submitError,
    updateField,
    submit,
    reset,
  }
}
