export const INITIAL_FORM_DATA = {
  // Step 1
  fullName: '',
  mobileNumber: '',
  emailAddress: '',
  whatsappNumber: '',
  // Step 2
  companyName: '',
  designation: '',
  city: '',
  state: '',
  businessCategory: '',
  // Step 3
  nexara360Interest: '',
  attendeesCount: '1',
  additionalAttendees: [],
  referralSource: '',
  businessRequirements: '',
  consent: false,
}

/**
 * Normalizes a phone string by stripping non-digits and leading +91 / 0 country prefixes
 * when longer than 10 digits, so pasted Indian numbers work seamlessly.
 */
export function normalizeIndianMobile(raw) {
  const digits = String(raw || '').replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2)
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1)
  }
  return digits
}

export function isValidIndianMobile(raw) {
  const normalized = normalizeIndianMobile(raw)
  return /^[6-9]\d{9}$/.test(normalized)
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim())
}

export function getRequiredAdditionalCount(attendeesCount) {
  switch (attendeesCount) {
    case '2':
      return 1
    case '3':
      return 2
    case '4':
      return 3
    case '5 or more':
      return 4
    default:
      return 0
  }
}

export function validateStep1(data) {
  const errors = {}

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).'
  }

  if (!data.mobileNumber.trim()) {
    errors.mobileNumber = 'Mobile number is required.'
  } else if (!isValidIndianMobile(data.mobileNumber)) {
    errors.mobileNumber = 'Enter a valid 10-digit Indian mobile number starting with 6–9.'
  }

  if (!data.emailAddress.trim()) {
    errors.emailAddress = 'Email address is required.'
  } else if (!isValidEmail(data.emailAddress)) {
    errors.emailAddress = 'Please enter a valid email address.'
  }

  if (data.whatsappNumber.trim() && !isValidIndianMobile(data.whatsappNumber)) {
    errors.whatsappNumber = 'Enter a valid 10-digit Indian WhatsApp number or leave blank.'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

export function validateStep2(data) {
  const errors = {}

  if (!data.city.trim()) {
    errors.city = 'City is required.'
  }
  if (!data.state.trim()) {
    errors.state = 'Please select your state.'
  }
  if (!data.businessCategory.trim()) {
    errors.businessCategory = 'Please select a business category.'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

export function validateStep3(data) {
  const errors = {}

  if (!data.nexara360Interest) {
    errors.nexara360Interest = 'Please select your interest in Nexara 360.'
  }

  if (!data.attendeesCount) {
    errors.attendeesCount = 'Please select the number of attendees.'
  }

  const requiredAdditional = getRequiredAdditionalCount(data.attendeesCount)
  if (requiredAdditional > 0) {
    const attendeeErrors = {}
    for (let i = 0; i < requiredAdditional; i += 1) {
      const name = (data.additionalAttendees[i] || '').trim()
      if (!name || name.length < 2) {
        attendeeErrors[i] = `Please enter Attendee ${i + 2}'s full name.`
      }
    }
    if (Object.keys(attendeeErrors).length > 0) {
      errors.additionalAttendees = attendeeErrors
    }
  }

  if (!data.referralSource) {
    errors.referralSource = 'Please tell us how you heard about this event.'
  }

  if (!data.consent) {
    errors.consent = 'Please confirm your consent to complete registration.'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

export function sanitizePayloadForSubmit(data, submissionId) {
  const requiredCount = getRequiredAdditionalCount(data.attendeesCount)
  const additionalNames =
    data.attendeesCount === '1'
      ? []
      : (data.additionalAttendees || [])
          .slice(0, data.attendeesCount === '5 or more' ? undefined : requiredCount)
          .map((n) => n.trim())
          .filter(Boolean)

  return {
    submissionId,
    fullName: data.fullName.trim(),
    mobileNumber: normalizeIndianMobile(data.mobileNumber),
    emailAddress: data.emailAddress.trim(),
    whatsappNumber: data.whatsappNumber.trim()
      ? normalizeIndianMobile(data.whatsappNumber)
      : '',
    companyName: data.companyName.trim(),
    designation: data.designation.trim(),
    city: data.city.trim(),
    state: data.state.trim(),
    businessCategory: data.businessCategory.trim(),
    nexara360Interest: data.nexara360Interest,
    attendeesCount: data.attendeesCount,
    additionalAttendees: additionalNames,
    referralSource: data.referralSource,
    businessRequirements: data.businessRequirements.trim(),
    consent: Boolean(data.consent),
  }
}
