import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import StepIndicator from './registration/StepIndicator'
import Step1Personal from './registration/Step1Personal'
import Step2Company from './registration/Step2Company'
import Step3EventDetails from './registration/Step3EventDetails'
import Step4Review from './registration/Step4Review'
import SuccessTicket from './registration/SuccessTicket'
import {
  INITIAL_FORM_DATA,
  sanitizePayloadForSubmit,
  validateStep1,
  validateStep2,
  validateStep3,
} from './registration/validation'

function createSubmissionId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
}

export default function RegistrationSection() {
  const cardTopRef = useRef(null)
  const inFlightRef = useRef(false)

  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState(1)
  const [completedSteps, setCompletedSteps] = useState([])
  const [formData, setFormData] = useState(INITIAL_FORM_DATA)
  const [errors, setErrors] = useState({})
  const [submissionId, setSubmissionId] = useState(() => createSubmissionId())
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [confirmedRegistration, setConfirmedRegistration] = useState(null)

  const scrollToFormTop = () => {
    cardTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
    if (submitError) setSubmitError('')
  }

  const goToStep = (targetStep) => {
    setDirection(targetStep >= step ? 1 : -1)
    setErrors({})
    setSubmitError('')
    setStep(targetStep)
    scrollToFormTop()
  }

  const handleNextFromStep1 = () => {
    const result = validateStep1(formData)
    if (!result.valid) {
      setErrors(result.errors)
      return
    }
    setCompletedSteps((prev) => Array.from(new Set([...prev, 1])))
    goToStep(2)
  }

  const handleNextFromStep2 = () => {
    const result = validateStep2(formData)
    if (!result.valid) {
      setErrors(result.errors)
      return
    }
    setCompletedSteps((prev) => Array.from(new Set([...prev, 1, 2])))
    goToStep(3)
  }

  const handleNextFromStep3 = () => {
    const result = validateStep3(formData)
    if (!result.valid) {
      setErrors(result.errors)
      return
    }
    setCompletedSteps((prev) => Array.from(new Set([...prev, 1, 2, 3])))
    goToStep(4)
  }

  const handleFinalSubmit = async () => {
    if (inFlightRef.current || isSubmitting) return

    // Re-validate all steps defensively before hitting the backend
    const s1 = validateStep1(formData)
    const s2 = validateStep2(formData)
    const s3 = validateStep3(formData)
    if (!s1.valid || !s2.valid || !s3.valid) {
      setSubmitError('Some required details need attention. Please review earlier steps.')
      return
    }

    inFlightRef.current = true
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const payload = sanitizePayloadForSubmit(formData, submissionId)
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      let body = null
      try {
        body = await response.json()
      } catch {
        body = null
      }

      if (!response.ok || !body || body.success !== true || !body.registrationId) {
        const message =
          body?.error ||
          (response.status === 404
            ? 'Registration endpoint is unavailable in this preview. Deploy on Cloudflare Pages or Netlify with GOOGLE_APPS_SCRIPT_URL configured.'
            : `Unable to save your registration right now (HTTP ${response.status}). Please try again in a moment.`)
        setSubmitError(message)
        return
      }

      setConfirmedRegistration({
        ...payload,
        registrationId: body.registrationId,
        submittedAt: body.submittedAt,
        emailSent: Boolean(body.emailSent),
      })
      scrollToFormTop()
    } catch {
      setSubmitError(
        'Network error while connecting to the registration server. Please check your connection and try again.'
      )
    } finally {
      inFlightRef.current = false
      setIsSubmitting(false)
    }
  }

  const handleRegisterAnother = () => {
    setConfirmedRegistration(null)
    setFormData(INITIAL_FORM_DATA)
    setErrors({})
    setCompletedSteps([])
    setSubmitError('')
    setSubmissionId(createSubmissionId())
    setDirection(-1)
    setStep(1)
    scrollToFormTop()
  }

  return (
    <section
      id="register"
      ref={cardTopRef}
      className="relative z-10 bg-invitation-stage pt-2 pb-12 sm:pb-14 scroll-mt-18"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-2xl border border-[#D9AA43]/50 bg-white shadow-[0_22px_55px_-18px_rgba(6,27,66,0.2)]"
        >
          {/* Card Header Banner */}
          {!confirmedRegistration && (
            <div className="bg-gradient-to-r from-[#04122D] via-[#061B42] to-[#073B84] px-5 py-3.5 sm:px-7 sm:py-4 border-b-2 border-[#D9AA43] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-white">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F5D98D]">
                  Delegate Pass Registration
                </p>
                <h2 className="mt-0.5 font-[family-name:var(--font-display)] text-lg sm:text-xl font-extrabold text-white">
                  Reserve Your Seat for GROWTH GRID 2027
                </h2>
              </div>
              <div className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-[#D9AA43]/50 bg-[#04122D]/65 px-3 py-1 text-[11px] font-semibold text-[#F5D98D]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#35A9F5]" />
                Encrypted Submission
              </div>
            </div>
          )}

          <div className="p-4 sm:p-6 lg:p-7">

            {confirmedRegistration ? (
              <SuccessTicket
                registration={confirmedRegistration}
                onRegisterAnother={handleRegisterAnother}
              />
            ) : (
              <>
                <StepIndicator
                  currentStep={step}
                  completedSteps={completedSteps}
                  onStepSelect={goToStep}
                />

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -24 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                  >
                    {step === 1 && (
                      <Step1Personal
                        data={formData}
                        errors={errors}
                        onChange={handleFieldChange}
                        onNext={handleNextFromStep1}
                      />
                    )}

                    {step === 2 && (
                      <Step2Company
                        data={formData}
                        errors={errors}
                        onChange={handleFieldChange}
                        onBack={() => goToStep(1)}
                        onNext={handleNextFromStep2}
                      />
                    )}

                    {step === 3 && (
                      <Step3EventDetails
                        data={formData}
                        errors={errors}
                        onChange={handleFieldChange}
                        onBack={() => goToStep(2)}
                        onNext={handleNextFromStep3}
                      />
                    )}

                    {step === 4 && (
                      <Step4Review
                        data={formData}
                        isSubmitting={isSubmitting}
                        submitError={submitError}
                        onEditStep={(target) => goToStep(target)}
                        onBack={() => goToStep(3)}
                        onSubmit={handleFinalSubmit}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
