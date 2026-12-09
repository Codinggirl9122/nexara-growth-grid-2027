import { User, Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react'

export default function Step1Personal({ data, errors, onChange, onNext }) {
  const handleSameAsMobile = () => {
    onChange('whatsappNumber', data.mobileNumber)
  }

  return (
    <div className="space-y-4">
      <div className="border-b border-[#061B42]/10 pb-3">
        <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#061B42]">
          Personal Information
        </h3>
        <p className="mt-0.5 text-xs sm:text-sm text-[#061B42]/70">
          Your delegate badge and official event updates will be issued using these details.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="block text-sm font-semibold text-[#061B42]">
            Full Name <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5">
            <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0755B8]/65" />
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              value={data.fullName}
              onChange={(e) => onChange('fullName', e.target.value)}
              placeholder="Enter your full name"
              className={`w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm text-[#061B42] placeholder:text-[#061B42]/35 focus:outline-none focus:ring-2 transition ${
                errors.fullName
                  ? 'border-red-500 focus:ring-red-500/20'
                  : 'border-[#061B42]/15 focus:border-[#0755B8] focus:ring-[#35A9F5]/25'
              }`}
            />
          </div>
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label htmlFor="mobileNumber" className="block text-sm font-semibold text-[#061B42]">
            Mobile Number (India) <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5 flex">
            <span className="inline-flex items-center gap-1.5 rounded-l-xl border border-r-0 border-[#061B42]/15 bg-[#F5F9FF] px-3 text-xs font-semibold text-[#061B42]/75">
              <Phone className="h-3.5 w-3.5 text-[#0755B8]" />
              +91
            </span>
            <input
              id="mobileNumber"
              name="mobileNumber"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={14}
              value={data.mobileNumber}
              onChange={(e) => onChange('mobileNumber', e.target.value)}
              placeholder="10-digit mobile number"
              className={`w-full rounded-r-xl border bg-white py-3 px-3.5 text-sm text-[#061B42] placeholder:text-[#061B42]/35 focus:outline-none focus:ring-2 transition ${
                errors.mobileNumber
                  ? 'border-red-500 focus:ring-red-500/20'
                  : 'border-[#061B42]/15 focus:border-[#0755B8] focus:ring-[#35A9F5]/25'
              }`}
            />
          </div>
          {errors.mobileNumber ? (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {errors.mobileNumber}
            </p>
          ) : (
            <p className="mt-1.5 text-[11px] text-[#061B42]/55">
              Enter 10 digits starting with 6, 7, 8, or 9.
            </p>
          )}
        </div>

        {/* WhatsApp Number */}
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="whatsappNumber" className="block text-sm font-semibold text-[#061B42]">
              WhatsApp Number <span className="text-xs font-normal text-[#061B42]/50">(Optional)</span>
            </label>
            {data.mobileNumber && (
              <button
                type="button"
                onClick={handleSameAsMobile}
                className="text-[11px] font-semibold text-[#0755B8] hover:text-[#061B42] underline underline-offset-2 cursor-pointer"
              >
                Same as mobile
              </button>
            )}
          </div>
          <div className="relative mt-1.5 flex">
            <span className="inline-flex items-center gap-1.5 rounded-l-xl border border-r-0 border-[#061B42]/15 bg-[#F5F9FF] px-3 text-xs font-semibold text-[#061B42]/75">
              <MessageCircle className="h-3.5 w-3.5 text-[#0755B8]" />
              +91
            </span>
            <input
              id="whatsappNumber"
              name="whatsappNumber"
              type="tel"
              inputMode="numeric"
              maxLength={14}
              value={data.whatsappNumber}
              onChange={(e) => onChange('whatsappNumber', e.target.value)}
              placeholder="Optional WhatsApp number"
              className={`w-full rounded-r-xl border bg-white py-3 px-3.5 text-sm text-[#061B42] placeholder:text-[#061B42]/35 focus:outline-none focus:ring-2 transition ${
                errors.whatsappNumber
                  ? 'border-red-500 focus:ring-red-500/20'
                  : 'border-[#061B42]/15 focus:border-[#0755B8] focus:ring-[#35A9F5]/25'
              }`}
            />
          </div>
          {errors.whatsappNumber && (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {errors.whatsappNumber}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div className="sm:col-span-2">
          <label htmlFor="emailAddress" className="block text-sm font-semibold text-[#061B42]">
            Email Address <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0755B8]/65" />
            <input
              id="emailAddress"
              name="emailAddress"
              type="email"
              autoComplete="email"
              value={data.emailAddress}
              onChange={(e) => onChange('emailAddress', e.target.value)}
              placeholder="name@company.in"
              className={`w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm text-[#061B42] placeholder:text-[#061B42]/35 focus:outline-none focus:ring-2 transition ${
                errors.emailAddress
                  ? 'border-red-500 focus:ring-red-500/20'
                  : 'border-[#061B42]/15 focus:border-[#0755B8] focus:ring-[#35A9F5]/25'
              }`}
            />
          </div>
          {errors.emailAddress && (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {errors.emailAddress}
            </p>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex justify-end pt-3 border-t border-[#061B42]/10">
        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#061B42] to-[#0755B8] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(7,85,184,0.55)] hover:brightness-110 active:scale-[0.99] transition cursor-pointer"
        >
          Continue to Profile Details
          <ArrowRight className="h-4 w-4 text-[#F5D98D]" />
        </button>
      </div>
    </div>
  )
}
