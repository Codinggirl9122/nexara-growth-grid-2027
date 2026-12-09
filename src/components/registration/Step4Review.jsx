import {
  ArrowLeft,
  CheckCircle2,
  Edit3,
  Loader2,
  AlertTriangle,
  ShieldCheck,
} from 'lucide-react'
import { normalizeIndianMobile } from './validation'

function SummaryRow({ label, value }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 py-2 border-b border-[#061B42]/8 last:border-b-0">
      <span className="text-xs font-medium text-[#061B42]/60">{label}</span>
      <span className="text-sm font-semibold text-[#061B42] sm:text-right break-words">
        {value || '—'}
      </span>
    </div>
  )
}

export default function Step4Review({
  data,
  isSubmitting,
  submitError,
  onEditStep,
  onBack,
  onSubmit,
}) {
  const formattedMobile = `+91 ${normalizeIndianMobile(data.mobileNumber)}`
  const formattedWhatsapp = data.whatsappNumber.trim()
    ? `+91 ${normalizeIndianMobile(data.whatsappNumber)}`
    : 'Not provided'
  const additionalList = (data.additionalAttendees || [])
    .map((n) => n.trim())
    .filter(Boolean)

  return (
    <div className="space-y-4">
      <div className="border-b border-[#061B42]/10 pb-3">
        <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#061B42]">
          Review &amp; Confirm Registration
        </h3>
        <p className="mt-0.5 text-xs sm:text-sm text-[#061B42]/70">
          Please verify your delegate details below before confirming your seat at Growth Grid 2027.
        </p>
      </div>

      {/* Review Summary Sections */}
      <div className="space-y-4">
        {/* Personal Info */}
        <div className="rounded-2xl border border-[#0755B8]/15 bg-[#F5F9FF] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0755B8]">
              01. Personal Information
            </h4>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => onEditStep(1)}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#0755B8] hover:bg-white transition cursor-pointer disabled:opacity-50"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Edit
            </button>
          </div>
          <div className="rounded-xl bg-white px-4 py-1.5 border border-[#061B42]/8">
            <SummaryRow label="Full Name" value={data.fullName} />
            <SummaryRow label="Mobile Number" value={formattedMobile} />
            <SummaryRow label="Email Address" value={data.emailAddress} />
            <SummaryRow label="WhatsApp Number" value={formattedWhatsapp} />
          </div>
        </div>

        {/* Company Info */}
        <div className="rounded-2xl border border-[#0755B8]/15 bg-[#F5F9FF] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0755B8]">
              02. Organization &amp; Role Profile
            </h4>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => onEditStep(2)}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#0755B8] hover:bg-white transition cursor-pointer disabled:opacity-50"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Edit
            </button>
          </div>
          <div className="rounded-xl bg-white px-4 py-1.5 border border-[#061B42]/8">
            <SummaryRow
              label="Company / Organization"
              value={data.companyName.trim() || 'Not provided (Individual)'}
            />
            <SummaryRow
              label="Designation"
              value={data.designation.trim() || 'Not provided'}
            />
            <SummaryRow label="City & State" value={`${data.city}, ${data.state}`} />
            <SummaryRow label="Category / Role" value={data.businessCategory} />
          </div>
        </div>

        {/* Event Participation */}
        <div className="rounded-2xl border border-[#0755B8]/15 bg-[#F5F9FF] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0755B8]">
              03. Event Participation
            </h4>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => onEditStep(3)}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#0755B8] hover:bg-white transition cursor-pointer disabled:opacity-50"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Edit
            </button>
          </div>
          <div className="rounded-xl bg-white px-4 py-1.5 border border-[#061B42]/8">
            <SummaryRow label="Interested in Nexara 360" value={data.nexara360Interest} />
            <SummaryRow label="Number of Attendees" value={data.attendeesCount} />
            {additionalList.length > 0 && (
              <SummaryRow
                label="Additional Attendees"
                value={additionalList.join(', ')}
              />
            )}
            <SummaryRow label="Referral Source" value={data.referralSource} />
            {data.businessRequirements.trim() && (
              <SummaryRow
                label="Requirements / Questions"
                value={data.businessRequirements}
              />
            )}
          </div>
        </div>
      </div>

      {/* Security / Verification Note */}
      <div className="flex items-center gap-2.5 rounded-xl border border-[#D9AA43]/35 bg-[#F5D98D]/15 px-4 py-3 text-xs text-[#061B42]/80">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#0755B8]" />
        <span>
          Your registration is recorded securely and verified before issuing your unique Guest Pass ID.
        </span>
      </div>

      {/* Submission Error Alert (placed directly above action bar for immediate visibility) */}
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-red-900 shadow-sm"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <div className="text-sm">
            <p className="font-bold">Registration could not be saved</p>
            <p className="mt-0.5 text-red-800">{submitError}</p>
          </div>
        </div>
      )}

      {/* Action Bar */}
      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-[#061B42]/10">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#061B42]/15 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#061B42] hover:bg-[#F5F9FF] transition cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={onSubmit}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient px-6 py-3 text-xs sm:text-sm font-extrabold tracking-wider uppercase text-[#061B42] shadow-[0_10px_24px_-8px_rgba(217,170,67,0.65)] hover:brightness-105 active:scale-[0.99] transition cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving Registration...
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" />
              CONFIRM REGISTRATION
            </>
          )}
        </button>
      </div>
    </div>
  )
}
