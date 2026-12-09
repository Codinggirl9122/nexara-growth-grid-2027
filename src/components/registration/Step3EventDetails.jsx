import { AnimatePresence, motion } from 'framer-motion'
import { Users, Plus, Trash2, MessageSquare, ArrowLeft, ArrowRight, CheckSquare } from 'lucide-react'
import {
  ATTENDEE_COUNT_OPTIONS,
  NEXARA_360_INTEREST_OPTIONS,
  REFERRAL_SOURCES,
} from '../../data/eventConfig'
import { getRequiredAdditionalCount } from './validation'

export default function Step3EventDetails({ data, errors, onChange, onBack, onNext }) {
  const requiredAdditional = getRequiredAdditionalCount(data.attendeesCount)
  const isFiveOrMore = data.attendeesCount === '5 or more'

  const handleAttendeeCountChange = (val) => {
    const reqCount = getRequiredAdditionalCount(val)
    const current = [...(data.additionalAttendees || [])]

    if (reqCount === 0) {
      onChange('attendeesCount', val)
      onChange('additionalAttendees', [])
      return
    }

    while (current.length < reqCount) {
      current.push('')
    }
    const nextList = val === '5 or more' ? current : current.slice(0, reqCount)
    onChange('attendeesCount', val)
    onChange('additionalAttendees', nextList)
  }

  const handleAdditionalNameChange = (idx, value) => {
    const updated = [...(data.additionalAttendees || [])]
    updated[idx] = value
    onChange('additionalAttendees', updated)
  }

  const handleAddExtraAttendee = () => {
    onChange('additionalAttendees', [...(data.additionalAttendees || []), ''])
  }

  const handleRemoveExtraAttendee = (idx) => {
    const updated = (data.additionalAttendees || []).filter((_, i) => i !== idx)
    onChange('additionalAttendees', updated)
  }

  const visibleAdditionalCount = isFiveOrMore
    ? Math.max(requiredAdditional, (data.additionalAttendees || []).length)
    : requiredAdditional

  return (
    <div className="space-y-4">
      <div className="border-b border-[#061B42]/10 pb-3">
        <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#061B42]">
          Event Participation
        </h3>
        <p className="mt-0.5 text-xs sm:text-sm text-[#061B42]/70">
          Let us know your interest in Nexara 360 and how many delegates are joining from your team.
        </p>
      </div>

      {/* Nexara 360 Interest */}
      <div>
        <span className="block text-sm font-semibold text-[#061B42]">
          Are you interested in Nexara 360? <span className="text-red-600">*</span>
        </span>
        <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Interested in Nexara 360">
          {NEXARA_360_INTEREST_OPTIONS.map((option) => {
            const selected = data.nexara360Interest === option.value
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onChange('nexara360Interest', option.value)}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition cursor-pointer ${
                  selected
                    ? 'border-[#0755B8] bg-[#061B42] text-white shadow-md'
                    : 'border-[#061B42]/15 bg-white text-[#061B42] hover:border-[#35A9F5] hover:bg-[#F5F9FF]'
                }`}
              >
                <span className={`text-sm font-bold ${selected ? 'text-[#F5D98D]' : 'text-[#061B42]'}`}>
                  {option.label}
                </span>
                <span className={`mt-1 text-xs leading-snug ${selected ? 'text-[#F5F9FF]/80' : 'text-[#061B42]/65'}`}>
                  {option.sublabel}
                </span>
              </button>
            )
          })}
        </div>
        {errors.nexara360Interest && (
          <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
            {errors.nexara360Interest}
          </p>
        )}
      </div>

      {/* Number of Attendees */}
      <div>
        <span className="block text-sm font-semibold text-[#061B42]">
          Number of attendees (including yourself) <span className="text-red-600">*</span>
        </span>
        <div className="mt-2.5 grid grid-cols-5 gap-2 sm:gap-3" role="radiogroup" aria-label="Number of attendees">
          {ATTENDEE_COUNT_OPTIONS.map((option) => {
            const selected = data.attendeesCount === option.value
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => handleAttendeeCountChange(option.value)}
                className={`rounded-xl border py-3 px-2 text-center transition cursor-pointer ${
                  selected
                    ? 'border-[#0755B8] bg-[#0755B8] text-white shadow-sm'
                    : 'border-[#061B42]/15 bg-white text-[#061B42] hover:border-[#35A9F5] hover:bg-[#F5F9FF]'
                }`}
              >
                <span className="block text-sm sm:text-base font-bold">{option.short}</span>
                <span className={`hidden sm:block text-[11px] ${selected ? 'text-white/85' : 'text-[#061B42]/55'}`}>
                  {option.value === '1' ? 'Solo' : 'Group'}
                </span>
              </button>
            )
          })}
        </div>
        {errors.attendeesCount && (
          <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
            {errors.attendeesCount}
          </p>
        )}
      </div>

      {/* Conditional Additional Attendee Name Fields */}
      <AnimatePresence initial={false}>
        {visibleAdditionalCount > 0 && (
          <motion.div
            key="additional-attendees-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl border border-[#35A9F5]/35 bg-[#F5F9FF] p-4 sm:p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#0755B8]" />
                  <h4 className="text-sm font-bold text-[#061B42]">
                    Additional Attendee Names
                  </h4>
                </div>
                <span className="text-[11px] font-medium text-[#0755B8]">
                  Attendee 1: {data.fullName || 'Primary Registrant'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {Array.from({ length: visibleAdditionalCount }).map((_, idx) => {
                  const fieldError = errors.additionalAttendees?.[idx]
                  const isOptionalExtra = isFiveOrMore && idx >= requiredAdditional
                  return (
                    <div key={`attendee-${idx}`} className="relative">
                      <label
                        htmlFor={`additionalAttendee-${idx}`}
                        className="block text-xs font-semibold text-[#061B42]"
                      >
                        Attendee {idx + 2} Full Name{' '}
                        {!isOptionalExtra ? (
                          <span className="text-red-600">*</span>
                        ) : (
                          <span className="font-normal text-[#061B42]/50">(Optional)</span>
                        )}
                      </label>
                      <div className="mt-1 flex items-center gap-1.5">
                        <input
                          id={`additionalAttendee-${idx}`}
                          type="text"
                          value={(data.additionalAttendees || [])[idx] || ''}
                          onChange={(e) => handleAdditionalNameChange(idx, e.target.value)}
                          placeholder={`Full name of attendee ${idx + 2}`}
                          className={`w-full rounded-xl border bg-white py-2.5 px-3.5 text-sm text-[#061B42] placeholder:text-[#061B42]/35 focus:outline-none focus:ring-2 transition ${
                            fieldError
                              ? 'border-red-500 focus:ring-red-500/20'
                              : 'border-[#061B42]/15 focus:border-[#0755B8] focus:ring-[#35A9F5]/25'
                          }`}
                        />
                        {isOptionalExtra && (
                          <button
                            type="button"
                            aria-label={`Remove attendee ${idx + 2}`}
                            onClick={() => handleRemoveExtraAttendee(idx)}
                            className="shrink-0 rounded-xl border border-red-200 bg-white p-2.5 text-red-600 hover:bg-red-50 transition cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      {fieldError && (
                        <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                          {fieldError}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>

              {isFiveOrMore && (
                <button
                  type="button"
                  onClick={handleAddExtraAttendee}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0755B8]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#0755B8] hover:border-[#0755B8] transition cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Another Attendee Name
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Referral Source */}
      <div>
        <label htmlFor="referralSource" className="block text-sm font-semibold text-[#061B42]">
          How did you hear about this event? <span className="text-red-600">*</span>
        </label>
        <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2.5" role="radiogroup" aria-label="How did you hear about this event">
          {REFERRAL_SOURCES.map((source) => {
            const selected = data.referralSource === source
            return (
              <button
                key={source}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onChange('referralSource', source)}
                className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-semibold text-center transition cursor-pointer ${
                  selected
                    ? 'border-[#0755B8] bg-[#061B42] text-[#F5D98D] shadow-sm'
                    : 'border-[#061B42]/15 bg-white text-[#061B42]/80 hover:border-[#35A9F5] hover:bg-[#F5F9FF]'
                }`}
              >
                {source}
              </button>
            )
          })}
        </div>
        {errors.referralSource && (
          <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
            {errors.referralSource}
          </p>
        )}
      </div>

      {/* Additional Requirements */}
      <div>
        <label htmlFor="businessRequirements" className="block text-sm font-semibold text-[#061B42]">
          Additional Business Requirements or Questions{' '}
          <span className="text-xs font-normal text-[#061B42]/50">(Optional)</span>
        </label>
        <div className="relative mt-1.5">
          <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#0755B8]/65" />
          <textarea
            id="businessRequirements"
            name="businessRequirements"
            rows={3}
            maxLength={600}
            value={data.businessRequirements}
            onChange={(e) => onChange('businessRequirements', e.target.value)}
            placeholder="Share partnership goals, specific topics you'd like covered, or questions for the Nexara 360 team..."
            className="w-full rounded-xl border border-[#061B42]/15 bg-white py-3 pl-10 pr-4 text-sm text-[#061B42] placeholder:text-[#061B42]/35 focus:border-[#0755B8] focus:outline-none focus:ring-2 focus:ring-[#35A9F5]/25 transition"
          />
        </div>
      </div>

      {/* Required Consent Checkbox */}
      <div
        className={`rounded-xl border p-4 transition ${
          errors.consent
            ? 'border-red-400 bg-red-50/60'
            : data.consent
              ? 'border-[#0755B8]/40 bg-[#F5F9FF]'
              : 'border-[#061B42]/15 bg-white'
        }`}
      >
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={Boolean(data.consent)}
            onChange={(e) => onChange('consent', e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-[#061B42]/30 text-[#0755B8] focus:ring-[#35A9F5] cursor-pointer"
          />
          <span className="text-xs sm:text-sm leading-relaxed text-[#061B42]/85">
            <span className="font-semibold text-[#061B42] inline-flex items-center gap-1">
              <CheckSquare className="h-3.5 w-3.5 text-[#0755B8] inline" />
              Registration Consent <span className="text-red-600">*</span>:
            </span>{' '}
            I confirm that the information provided is accurate and authorize Nexara Network to contact me via phone, WhatsApp, or email with Growth Grid 2027 pass updates and event logistics.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-2 text-xs font-medium text-red-600" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      {/* Action Bar */}
      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-[#061B42]/10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#061B42]/15 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#061B42] hover:bg-[#F5F9FF] transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#061B42] to-[#0755B8] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(7,85,184,0.55)] hover:brightness-110 active:scale-[0.99] transition cursor-pointer"
        >
          Review &amp; Confirm
          <ArrowRight className="h-4 w-4 text-[#F5D98D]" />
        </button>
      </div>
    </div>
  )
}
