const REGISTRATION_CLOSED = true

const ALLOWED_CATEGORIES = new Set([
  'ISP / Telecom',
  'LCO / Broadband',
  'Technology Partner',
  'Technical Team',
  'B2B / Corporate',
  'System Integrator',
  'Distributor',
  'Media Partner',
  'Sponsor',
  'Business Leader',
  'Guest / Invitee',
  'Other',
])

const ALLOWED_INTEREST = new Set([
  "Yes, I'm interested",
  "I'd like to know more",
  'Not at the moment',
])

const ALLOWED_ATTENDEE_COUNTS = new Set(['1', '2', '3', '4', '5 or more'])

const ALLOWED_REFERRALS = new Set([
  'WhatsApp',
  'Email Invitation',
  'Social Media',
  'Direct Invitation',
  'Business Associate',
  'Other',
])

// In-memory idempotency cache for warm serverless/isolate instances
const processedSubmissions = new Map()

function normalizeIndianMobile(raw) {
  const digits = String(raw || '').replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2)
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1)
  return digits
}

function isValidIndianMobile(raw) {
  return /^[6-9]\d{9}$/.test(normalizeIndianMobile(raw))
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim())
}

function getRequiredAdditionalCount(attendeesCount) {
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

function generateRegistrationId() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = new Uint8Array(6)
  crypto.getRandomValues(bytes)
  let code = ''
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[bytes[i] % alphabet.length]
  }
  return `NXG27-${code}`
}

function formatIstTimestamp(date = new Date()) {
  return (
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date) + ' IST'
  )
}

function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}

function validatePayload(payload) {
  if (!payload || typeof payload !== 'object') {
    return 'Invalid request payload.'
  }

  const fullName = String(payload.fullName || '').trim()
  if (fullName.length < 2 || fullName.length > 120) {
    return 'Full Name must be between 2 and 120 characters.'
  }

  if (!isValidIndianMobile(payload.mobileNumber)) {
    return 'Please provide a valid 10-digit Indian mobile number.'
  }

  const emailAddress = String(payload.emailAddress || '').trim()
  if (!isValidEmail(emailAddress)) {
    return 'Please provide a valid email address.'
  }

  const whatsappRaw = String(payload.whatsappNumber || '').trim()
  if (whatsappRaw && !isValidIndianMobile(whatsappRaw)) {
    return 'WhatsApp number must be a valid 10-digit Indian mobile number.'
  }

  if (!String(payload.city || '').trim()) {
    return 'City is required.'
  }
  if (!String(payload.state || '').trim()) {
    return 'State is required.'
  }
  if (!ALLOWED_CATEGORIES.has(payload.businessCategory)) {
    return 'Please select a valid Business Category.'
  }
  if (!ALLOWED_INTEREST.has(payload.nexara360Interest)) {
    return 'Please indicate your interest in Nexara 360.'
  }
  if (!ALLOWED_ATTENDEE_COUNTS.has(payload.attendeesCount)) {
    return 'Please select a valid number of attendees.'
  }

  const additionalAttendees = Array.isArray(payload.additionalAttendees)
    ? payload.additionalAttendees.map((name) => String(name || '').trim()).filter(Boolean)
    : []

  const requiredAdditional = getRequiredAdditionalCount(payload.attendeesCount)
  if (additionalAttendees.length < requiredAdditional) {
    return `Please provide names for all ${requiredAdditional} additional attendee(s).`
  }

  if (!ALLOWED_REFERRALS.has(payload.referralSource)) {
    return 'Please select how you heard about this event.'
  }

  if (payload.consent !== true) {
    return 'Registration consent is required.'
  }

  return null
}

export async function handleRegisterRequest(req, env = {}) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 })
  }

  if (req.method !== 'POST') {
    return jsonResponse(405, {
      success: false,
      error: 'Method not allowed. Use POST.',
    })
  }

  if (REGISTRATION_CLOSED) {
    return jsonResponse(410, {
      success: false,
      registrationClosed: true,
      error:
        'Thank you for your interest in NEXARA NETWORK – GROWTH GRID 2027. Our event held on 23 December 2026 has now concluded, and registrations are officially closed.',
    })
  }

  let rawBody
  try {
    rawBody = await req.json()
  } catch {
    return jsonResponse(400, {
      success: false,
      error: 'Request body must be valid JSON.',
    })
  }

  const validationError = validatePayload(rawBody)
  if (validationError) {
    return jsonResponse(400, {
      success: false,
      error: validationError,
    })
  }

  const submissionId = String(rawBody.submissionId || '').trim() || crypto.randomUUID()

  if (processedSubmissions.has(submissionId)) {
    const cached = processedSubmissions.get(submissionId)
    return jsonResponse(200, cached)
  }

  const appsScriptUrl = String(env.GOOGLE_APPS_SCRIPT_URL || '').trim()
  if (!appsScriptUrl) {
    return jsonResponse(503, {
      success: false,
      error:
        'Google Sheets integration is not configured yet. Set GOOGLE_APPS_SCRIPT_URL in your hosting environment variables.',
    })
  }

  let parsedUrl
  try {
    parsedUrl = new URL(appsScriptUrl)
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
      throw new Error('Invalid protocol')
    }
  } catch {
    return jsonResponse(500, {
      success: false,
      error: 'Server configuration error: GOOGLE_APPS_SCRIPT_URL is not a valid URL.',
    })
  }

  const registrationId = generateRegistrationId()
  const submittedAtIso = new Date().toISOString()
  const submittedAtIst = formatIstTimestamp()

  const additionalAttendees = Array.isArray(rawBody.additionalAttendees)
    ? rawBody.additionalAttendees.map((name) => String(name || '').trim()).filter(Boolean)
    : []

  const appsScriptSecret = String(env.APPS_SCRIPT_SECRET || '').trim()

  const recordForSheet = {
    submissionId,
    registrationId,
    submittedAtIso,
    submittedAtIst,
    fullName: String(rawBody.fullName).trim(),
    mobileNumber: normalizeIndianMobile(rawBody.mobileNumber),
    emailAddress: String(rawBody.emailAddress).trim(),
    whatsappNumber: String(rawBody.whatsappNumber || '').trim()
      ? normalizeIndianMobile(rawBody.whatsappNumber)
      : '',
    companyName: String(rawBody.companyName || '').trim(),
    designation: String(rawBody.designation || '').trim(),
    city: String(rawBody.city).trim(),
    state: String(rawBody.state).trim(),
    businessCategory: String(rawBody.businessCategory).trim(),
    nexara360Interest: String(rawBody.nexara360Interest).trim(),
    attendeesCount: String(rawBody.attendeesCount).trim(),
    additionalAttendees,
    referralSource: String(rawBody.referralSource).trim(),
    businessRequirements: String(rawBody.businessRequirements || '').trim().slice(0, 600),
    consent: true,
    ...(appsScriptSecret ? { secret: appsScriptSecret } : {}),
  }

  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)

    const upstreamRes = await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(recordForSheet),
      redirect: 'follow',
      signal: controller.signal,
    })

    clearTimeout(timeout)

    const rawText = await upstreamRes.text()
    let upstreamJson = null
    try {
      upstreamJson = JSON.parse(rawText)
    } catch {
      upstreamJson = null
    }

    if (!upstreamRes.ok || !upstreamJson || upstreamJson.success !== true) {
      return jsonResponse(502, {
        success: false,
        error:
          upstreamJson?.error ||
          'Failed to verify registration persistence in Google Sheets. Please try again.',
      })
    }

    const finalResponse = {
      success: true,
      registrationId: upstreamJson.registrationId || registrationId,
      submittedAt: upstreamJson.submittedAt || submittedAtIst,
      emailSent: Boolean(upstreamJson.emailSent),
      ...(upstreamJson.emailError ? { emailError: String(upstreamJson.emailError) } : {}),
    }

    processedSubmissions.set(submissionId, finalResponse)
    if (processedSubmissions.size > 500) {
      const oldestKey = processedSubmissions.keys().next().value
      processedSubmissions.delete(oldestKey)
    }

    return jsonResponse(200, finalResponse)
  } catch (err) {
    const isTimeout = err?.name === 'AbortError'
    return jsonResponse(504, {
      success: false,
      error: isTimeout
        ? 'The registration service timed out while saving your entry. Please try again.'
        : 'Could not reach the Google Sheets registration service. Please try again.',
    })
  }
}
